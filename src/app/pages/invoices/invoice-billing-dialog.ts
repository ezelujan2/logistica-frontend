import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { SelectButtonModule } from 'primeng/selectbutton';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { InputTextModule } from 'primeng/inputtext';
import { DatePickerModule } from 'primeng/datepicker';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ClientService } from '../../service/client.service';
import { ServiceService } from '../../service/service.service';
import { ArcaStatus, InvoiceForm, InvoiceService, emptyInvoiceForm, isInvoiceFormComplete, purchaseOrderLabel } from '../../service/invoice.service';
import { InvoiceFields } from '../service-list/invoice-fields';
import { ARCA_ACTIVITY_LABELS, DEFAULT_ARCA_ACTIVITY, IVA_CONDITION_LABELS, labelOf, optionsOf } from '../../service/labels';

interface VoucherTotals {
    net: number;
    vat: number;
    total: number;
    byRate: { rate: number; base: number; amount: number }[];
}

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

/**
 * Neto de un servicio en la factura de ARCA, igual que invoiceNet del backend:
 * uno viejo guardado con IVA en cero se presupuestó por el total, y el IVA va
 * adentro de ese precio.
 */
function invoiceNet(s: any): number {
    const rate = Number(s.taxRatePercentage ?? 0);
    const withoutVat = ['OFFICIAL_A', 'MONOTRIBUTO'].includes(String(s.billing_type)) && Number(s.tax_amount || 0) === 0 && Number(s.net_amount || 0) > 0;
    if (!withoutVat || rate === 0) return Number(s.net_amount || 0);
    return round2(Number(s.total_amount || 0) / (1 + rate / 100));
}

/** Igual que voucherTotals del backend: el IVA se calcula por alícuota sobre la suma de netos. */
function voucherTotals(services: any[]): VoucherTotals {
    const bases = new Map<number, number>();
    for (const s of services) {
        const rate = Number(s.taxRatePercentage ?? 0);
        bases.set(rate, round2((bases.get(rate) ?? 0) + invoiceNet(s)));
    }
    const byRate = [...bases.entries()].sort((a, b) => a[0] - b[0]).map(([rate, base]) => ({ rate, base, amount: round2(base * (rate / 100)) }));
    const net = round2(byRate.reduce((sum, r) => sum + r.base, 0));
    const vat = round2(byRate.reduce((sum, r) => sum + r.amount, 0));
    return { net, vat, total: round2(net + vat), byRate };
}

/**
 * Facturar: cliente, reportes listos para facturar y los datos de la factura.
 * Se emite en ARCA o se registra una hecha a mano. Lo usan la pantalla de
 * Facturas y Servicios › A Facturar; quien lo abre pone el p-confirmDialog y el
 * p-toast.
 */
@Component({
    selector: 'app-invoice-billing-dialog',
    standalone: true,
    imports: [CommonModule, FormsModule, DialogModule, ButtonModule, SelectModule, SelectButtonModule, TableModule, TagModule, InputTextModule, DatePickerModule, InvoiceFields],
    template: `
        <p-dialog [visible]="visible" (visibleChange)="visibleChange.emit($event)" header="Facturar" [modal]="true" [style]="{ width: '820px', 'max-width': '95vw' }" [maximizable]="true" (onShow)="onShow()">
            <div class="flex flex-col gap-4">
                <div class="flex flex-col gap-2">
                    <label class="font-bold">Cliente</label>
                    <p-select [options]="clients" [(ngModel)]="client" optionLabel="name" (onChange)="loadGroups()" placeholder="Elegí el cliente" appendTo="body" styleClass="w-full" [filter]="true" filterBy="name" />
                    <small *ngIf="padronMismatch" class="text-orange-600"><i class="pi pi-exclamation-triangle mr-1"></i>{{ padronMismatch }}</small>
                </div>

                <div *ngIf="client && mode === 'arca' && !client.address?.trim()" class="flex flex-col gap-2 p-3 rounded-lg border border-orange-200 bg-orange-50 dark:bg-orange-900/20 dark:border-orange-800">
                    <span class="text-sm text-orange-800 dark:text-orange-200"><i class="pi pi-exclamation-triangle mr-1"></i>Al cliente le falta el <b>domicilio</b>, obligatorio para emitir. Cargalo acá y queda guardado en su ficha.</span>
                    <div class="flex flex-wrap gap-2">
                        <input pInputText [(ngModel)]="addressDraft" placeholder="Calle 123 - Localidad, Provincia" class="flex-1 min-w-48" (keyup.enter)="saveAddress()" />
                        <p-button *ngIf="client.cuit" icon="pi pi-search" label="Buscar en ARCA" [outlined]="true" [loading]="addressLoading" (click)="lookupAddress()" />
                        <p-button label="Guardar" icon="pi pi-check" [disabled]="!addressDraft.trim()" [loading]="addressSaving" (click)="saveAddress()" />
                    </div>
                    <small *ngIf="addressFromArca" class="text-muted-color">Lo trajo ARCA con el CUIT: revisalo y guardá.</small>
                </div>

                <div *ngIf="arca?.enabled" class="flex flex-wrap items-center gap-3">
                    <p-selectButton [options]="modes" [(ngModel)]="mode" (onChange)="pickVoucherType()" optionLabel="label" optionValue="value" [allowEmpty]="false" />
                    <p-tag *ngIf="mode === 'arca' && arca?.env !== 'produccion'" severity="warn" value="ARCA de prueba: sin validez fiscal" />
                </div>

                <app-invoice-fields *ngIf="client" [form]="form" [clientId]="client.id" [suggest]="true" [arca]="mode === 'arca'" />

                <div *ngIf="client">
                    <h3 class="font-bold text-lg mb-2">Reportes listos para facturar</h3>
                    <p-table [value]="groups" [(selection)]="selected" (selectionChange)="pickVoucherType()" dataKey="id" [scrollable]="true" scrollHeight="300px" [loading]="loading">
                        <ng-template pTemplate="header">
                            <tr>
                                <th style="width: 3rem"><p-tableHeaderCheckbox /></th>
                                <th>Reporte</th>
                                <th>OC del cliente<span *ngIf="client?.requires_purchase_order" class="text-orange-600"> *</span></th>
                                <th>Viajes</th>
                                <th class="text-right">Neto</th>
                                <th class="text-right">Total</th>
                            </tr>
                        </ng-template>
                        <ng-template pTemplate="body" let-group>
                            <tr>
                                <td><p-tableCheckbox [value]="group" /></td>
                                <td>{{ group.code }}</td>
                                <td><input pInputText [(ngModel)]="purchaseOrders[group.id]" [placeholder]="client?.requires_purchase_order ? 'Obligatoria' : 'Opcional'" [class.ng-invalid]="client?.requires_purchase_order && !purchaseOrders[group.id]?.trim()" [class.ng-dirty]="client?.requires_purchase_order && !purchaseOrders[group.id]?.trim()" class="w-32 p-inputtext-sm" /></td>
                                <td>{{ group.serviceCount }}</td>
                                <td class="text-right">{{ group.netAmount | currency: 'ARS' : 'symbol-narrow' : '1.2-2' }}</td>
                                <td class="text-right">{{ group.totalAmount | currency: 'ARS' : 'symbol-narrow' : '1.2-2' }}</td>
                            </tr>
                        </ng-template>
                        <ng-template pTemplate="emptymessage">
                            <tr><td colspan="6" class="text-center p-4">Este cliente no tiene reportes listos para facturar.</td></tr>
                        </ng-template>
                    </p-table>
                    <div *ngIf="missingPurchaseOrders" class="text-sm text-orange-600 mt-2"><i class="pi pi-exclamation-triangle mr-1"></i>Este cliente pide orden de compra: completá la OC de cada reporte elegido.</div>
                    <div *ngIf="selected.length" class="flex flex-col items-end gap-1 mt-2 text-sm">
                        <div>Neto: <b>{{ totals.net | currency: 'ARS' : 'symbol-narrow' : '1.2-2' }}</b></div>
                        <div *ngFor="let r of totals.byRate">IVA {{ r.rate }}%: {{ r.amount | currency: 'ARS' : 'symbol-narrow' : '1.2-2' }}</div>
                        <div class="text-base">Total: <b>{{ totals.total | currency: 'ARS' : 'symbol-narrow' : '1.2-2' }}</b></div>
                    </div>
                </div>

                <div *ngIf="client && mode === 'arca'" class="grid grid-cols-12 gap-3">
                    <div class="col-span-12 md:col-span-8 flex flex-col gap-2">
                        <label class="font-bold">Actividad</label>
                        <p-select [options]="activities" [(ngModel)]="activity" optionLabel="label" optionValue="value" appendTo="body" styleClass="w-full" />
                    </div>
                    <div class="col-span-12 md:col-span-4 flex flex-col gap-2">
                        <label class="font-bold">Vencimiento del pago</label>
                        <p-datepicker [(ngModel)]="paymentDue" dateFormat="dd/mm/yy" [showIcon]="true" [minDate]="form.issueDate ?? today" appendTo="body" styleClass="w-full" />
                    </div>
                </div>

                <div *ngIf="mode === 'arca' && freightAtReducedRate" class="text-sm text-orange-600">
                    <i class="pi pi-exclamation-triangle mr-1"></i>Hay fletes con IVA al 10,5%: el transporte de carga suele ir al 21%. Revisá el IVA de esos servicios antes de emitir.
                </div>

                <div *ngIf="client && mode === 'arca'" class="flex flex-col gap-2">
                    <label class="font-bold">Texto adicional <span class="font-normal text-muted-color">(opcional)</span></label>
                    <input pInputText [(ngModel)]="extraText" maxlength="200" placeholder="Ej: Traslados de personal octubre" class="w-full" />
                </div>

                <div *ngIf="mode === 'arca' && selected.length" class="rounded border border-surface-200 dark:border-surface-700 p-3 text-sm">
                    <div class="font-semibold mb-2">Así salen las filas de la factura</div>
                    <div *ngFor="let g of selected" class="flex justify-between gap-4 py-1">
                        <span>{{ lineText(g) }}</span>
                        <span class="whitespace-nowrap">{{ g.totalAmount | currency: 'ARS' : 'symbol-narrow' : '1.2-2' }}</span>
                    </div>
                    <div *ngIf="vatIncluded" class="text-xs text-muted-color mt-2">Factura B: los importes van con el IVA incluido, sin discriminar.</div>
                    <div *ngIf="fceRequired" class="text-xs text-orange-600 mt-2">
                        <i class="pi pi-exclamation-triangle mr-1"></i>Empresa del registro de FCE y el total llega a {{ arca?.fceMin | currency: 'ARS' : 'symbol-narrow' : '1.0-0' }}: corresponde FCE A<span *ngIf="form.voucherType === 201"> y ya quedó elegida</span>.
                    </div>
                    <div *ngIf="client?.receives_fce && !fceRequired && arca?.fceMin && !vatIncluded" class="text-xs text-muted-color mt-2">
                        Empresa del registro de FCE, pero el total no llega a {{ arca?.fceMin | currency: 'ARS' : 'symbol-narrow' : '1.0-0' }}: va Factura A.
                    </div>
                </div>
            </div>
            <ng-template pTemplate="footer">
                <p-button label="Cancelar" icon="pi pi-times" [text]="true" (click)="visibleChange.emit(false)" />
                <p-button *ngIf="mode === 'arca'" label="Emitir en ARCA" icon="pi pi-send" severity="success" (click)="confirmArca()" [loading]="busy" [disabled]="!client || !selected.length || busy || missingPurchaseOrders" />
                <p-button *ngIf="mode !== 'arca'" label="Registrar factura" icon="pi pi-check" severity="success" (click)="register()" [loading]="busy" [disabled]="!client || !selected.length || !complete(form) || busy || missingPurchaseOrders" />
            </ng-template>
        </p-dialog>
    `
})
export class InvoiceBillingDialog {
    @Input() visible = false;
    @Output() visibleChange = new EventEmitter<boolean>();
    /** Cliente con el que se abre (por ejemplo, el de los servicios seleccionados). */
    @Input() presetClientId: number | null = null;
    /** Avisa cuando se facturó, con la factura creada. */
    @Output() invoiced = new EventEmitter<any>();

    clients: any[] = [];
    client: any = null;
    groups: any[] = [];
    selected: any[] = [];
    form: InvoiceForm = emptyInvoiceForm();
    arca: ArcaStatus | null = null;
    mode: 'arca' | 'manual' = 'manual';
    readonly modes = [
        { label: 'Emitir en ARCA', value: 'arca' },
        { label: 'Registrar una hecha a mano', value: 'manual' }
    ];
    /** OC de cada reporte, editable acá; se guarda en el reporte al facturar. */
    purchaseOrders: Record<number, string> = {};
    extraText = '';
    /** Actividad de LECMA que se informa en ARCA. */
    readonly activities = optionsOf(ARCA_ACTIVITY_LABELS);
    activity = DEFAULT_ARCA_ACTIVITY;
    loading = false;
    busy = false;
    readonly complete = isInvoiceFormComplete;

    constructor(
        private clientService: ClientService,
        private serviceService: ServiceService,
        private invoiceService: InvoiceService,
        private messageService: MessageService,
        private confirmationService: ConfirmationService
    ) {}

    /** Exentos y consumidores finales: Factura B, con el IVA incluido sin discriminar. */
    get vatIncluded(): boolean {
        return this.client?.iva_condition === 'EXENTO' || this.client?.iva_condition === 'CONSUMIDOR_FINAL';
    }

    /** Igual que el backend: "Honorarios por servicios según REP-0123 OC 3196 - texto". */
    lineText(group: any): string {
        const oc = this.purchaseOrders[group.id]?.trim();
        const base = `Honorarios por servicios según ${group.code}${oc ? ' ' + purchaseOrderLabel(oc) : ''}`;
        return this.extraText.trim() ? `${base} - ${this.extraText.trim()}` : base;
    }

    /** Cliente que pide OC: cada reporte elegido tiene que tenerla. */
    get missingPurchaseOrders(): boolean {
        return !!this.client?.requires_purchase_order && this.selected.some((g) => !this.purchaseOrders[g.id]?.trim());
    }

    /** Fletes con IVA reducido: el transporte de carga suele ir al 21%. */
    get freightAtReducedRate(): boolean {
        return this.selected.some((g) => g.billable.some((s: any) => s.serviceType === 'FREIGHT' && Number(s.taxRatePercentage) === 10.5));
    }

    /** Vencimiento del pago: emisión + plazo del cliente (30 días si no tiene), salvo que se cambie a mano. */
    private customPaymentDue: Date | null = null;
    readonly today = new Date();

    private defaultPaymentDue: { key: string; date: Date } | null = null;

    /** Siempre el mismo objeto mientras no cambien la emisión ni el plazo: una fecha nueva en cada vuelta traba el calendario. */
    get paymentDue(): Date {
        if (this.customPaymentDue) return this.customPaymentDue;
        const issue = new Date(this.form.issueDate ?? this.today);
        const days = this.client?.payment_terms_days ?? 30;
        const key = `${issue.toDateString()}|${days}`;
        if (this.defaultPaymentDue?.key !== key) {
            const date = new Date(issue);
            date.setDate(date.getDate() + days);
            this.defaultPaymentDue = { key, date };
        }
        return this.defaultPaymentDue.date;
    }

    set paymentDue(value: Date) {
        this.customPaymentDue = value;
    }

    /** Empresa del registro de FCE y el total llega al mínimo: va FCE A. */
    get fceRequired(): boolean {
        return !!this.client?.receives_fce && !this.vatIncluded && !!this.arca?.fceMin && this.selectedTotal >= this.arca.fceMin;
    }

    /** Neto, IVA por alícuota y total, calculados igual que lo que se manda a ARCA. */
    get totals(): VoucherTotals {
        return voucherTotals(this.selected.flatMap((g) => g.billable));
    }

    get selectedTotal(): number {
        return this.totals.total;
    }

    /**
     * En ARCA el tipo sale del cliente y del total: Factura B a exentos y
     * consumidores finales; FCE A a las empresas del registro de FCE desde el
     * monto mínimo; si no, Factura A. Se puede cambiar a mano, pero al emitir
     * se controla igual.
     */
    pickVoucherType() {
        if (this.mode !== 'arca' || !this.client) return;
        this.form.voucherType = this.vatIncluded ? 6 : this.fceRequired ? 201 : 1;
    }

    async onShow() {
        this.client = null;
        this.padronMismatch = null;
        this.groups = [];
        this.selected = [];
        this.form = emptyInvoiceForm();
        this.purchaseOrders = {};
        this.extraText = '';
        this.activity = DEFAULT_ARCA_ACTIVITY;
        this.customPaymentDue = null;
        this.invoiceService
            .arcaStatus()
            .then((st) => {
                this.arca = st;
                this.mode = st.enabled ? 'arca' : 'manual';
            })
            .catch(() => {
                this.arca = null;
                this.mode = 'manual';
            });
        if (!this.clients.length) this.clients = await this.clientService.getClients();
        if (this.presetClientId) {
            this.client = this.clients.find((c) => c.id === this.presetClientId) ?? null;
            if (this.client) this.loadGroups();
        }
    }

    /**
     * Reportes en "Generado" o "A Facturar" (son el mismo paso). Sólo cuentan
     * los servicios que se pueden facturar: ni cancelados ni ya facturados.
     */
    /** Si la condición frente al IVA de la ficha no coincide con la de ARCA. */
    padronMismatch: string | null = null;

    /** Domicilio para completar desde el diálogo cuando el cliente no lo tiene. */
    addressDraft = '';
    addressFromArca = false;
    addressLoading = false;
    addressSaving = false;

    async lookupAddress() {
        const client = this.client;
        if (!client?.cuit) return;
        this.addressLoading = true;
        try {
            const p = await this.invoiceService.padron(client.cuit);
            if (this.client !== client) return;
            if (p.address) {
                this.addressDraft = p.address;
                this.addressFromArca = true;
            } else {
                this.messageService.add({ severity: 'warn', summary: 'ARCA', detail: p.warning ?? 'ARCA no tiene el domicilio de ese CUIT: cargalo a mano.' });
            }
        } catch (e: any) {
            this.messageService.add({ severity: 'error', summary: 'ARCA', detail: e?.error?.error ?? 'No se pudo consultar ARCA.' });
        } finally {
            this.addressLoading = false;
        }
    }

    async saveAddress() {
        const client = this.client;
        const address = this.addressDraft.trim();
        if (!client?.id || !address) return;
        this.addressSaving = true;
        try {
            await this.clientService.updateClient(client.id, { ...client, address });
            client.address = address;
            this.messageService.add({ severity: 'success', summary: 'Domicilio guardado', detail: `Quedó en la ficha de ${client.name}.`, life: 3000 });
        } catch {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo guardar el domicilio.' });
        } finally {
            this.addressSaving = false;
        }
    }

    private async checkPadron() {
        this.padronMismatch = null;
        this.addressDraft = '';
        this.addressFromArca = false;
        const client = this.client;
        if (!this.arca?.enabled || !client?.cuit) return;
        try {
            const p = await this.invoiceService.padron(client.cuit);
            if (this.client !== client) return;
            // Si le falta el domicilio, ya queda propuesto el de ARCA para revisar y guardar.
            if (!client.address?.trim() && p.address && !this.addressDraft) {
                this.addressDraft = p.address;
                this.addressFromArca = true;
            }
            if (!p.ivaCondition || p.ivaCondition === client.iva_condition) return;
            const saved = client.iva_condition ? labelOf(IVA_CONDITION_LABELS, client.iva_condition) : 'sin cargar';
            this.padronMismatch = `En ARCA figura como ${labelOf(IVA_CONDITION_LABELS, p.ivaCondition)} y en la ficha del cliente está ${saved}. Revisalo en Clientes antes de emitir.`;
        } catch {
            // Sin respuesta del padrón se factura igual.
        }
    }

    async loadGroups() {
        this.selected = [];
        this.form = emptyInvoiceForm();
        this.checkPadron();
        if (!this.client) return;
        this.loading = true;
        try {
            const groups = await this.serviceService.getGroups({ clientId: this.client.id, status: 'GENERATED,PENDING_INVOICE' });
            this.groups = groups
                .map((g: any) => {
                    const billable = (g.services ?? []).filter((s: any) => s.status !== 'CANCELLED' && !s.invoiceId && s.currency !== 'USD');
                    const t = voucherTotals(billable);
                    return { ...g, billable, serviceCount: billable.length, netAmount: t.net, totalAmount: t.total };
                })
                .filter((g: any) => g.serviceCount > 0);
            this.purchaseOrders = Object.fromEntries(this.groups.map((g) => [g.id, g.purchaseOrder ?? '']));
        } catch {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar los reportes.' });
        } finally {
            this.loading = false;
        }
    }

    private selectedPurchaseOrders(): Record<number, string> {
        return Object.fromEntries(this.selected.map((g) => [g.id, this.purchaseOrders[g.id] ?? '']));
    }

    private serviceIds(): number[] {
        return this.selected.flatMap((g) => g.billable.map((s: any) => s.id));
    }

    confirmArca() {
        const type = this.form.voucherType === 201 ? 'Factura de Crédito Electrónica A' : this.form.voucherType === 6 ? 'Factura B' : 'Factura A';
        if ((this.form.voucherType === 6) !== this.vatIncluded) {
            const due = this.vatIncluded ? 'Factura B' : 'Factura A o FCE';
            this.messageService.add({ severity: 'warn', summary: 'Tipo de factura', detail: `A este cliente le corresponde ${due} según su condición frente al IVA.` });
            return;
        }
        if (this.fceRequired && this.form.voucherType === 1) {
            this.messageService.add({ severity: 'warn', summary: 'Tipo de factura', detail: 'El cliente está en el registro de FCE y el total llega al mínimo: corresponde FCE A.' });
            return;
        }
        if (this.form.voucherType === 201 && !this.client.receives_fce) {
            this.messageService.add({ severity: 'warn', summary: 'Tipo de factura', detail: 'El cliente no está marcado como empresa del registro de FCE: corresponde Factura A.' });
            return;
        }
        if (!this.client.address?.trim()) {
            this.messageService.add({ severity: 'warn', summary: 'Falta el domicilio', detail: 'El domicilio del cliente es obligatorio en la factura. Completalo debajo del cliente.' });
            return;
        }
        const total = this.selectedTotal.toLocaleString('es-AR', { maximumFractionDigits: 2 });
        const freight = this.freightAtReducedRate ? '<br><br><b>Ojo:</b> hay fletes con IVA al 10,5%; el transporte de carga suele ir al 21%.' : '';
        const test = this.arca?.env !== 'produccion' ? '<br><br><b>ARCA de prueba:</b> la factura no tiene validez fiscal.' : '';
        this.confirmationService.confirm({
            header: 'Emitir en ARCA',
            message: `Se va a emitir una <b>${type}</b> a <b>${this.client.name}</b> por aprox. <b>$${total}</b> (${this.selected.length} reporte/s), con vencimiento del pago el <b>${this.paymentDue.toLocaleDateString('es-AR')}</b>.${freight}<br><br>Una vez emitida no se puede editar: se corrige con nota de crédito.${test}`,
            acceptLabel: 'Emitir',
            rejectLabel: 'Cancelar',
            accept: () => this.emit()
        });
    }

    private async emit() {
        this.busy = true;
        try {
            const invoice = await this.invoiceService.emitArca(this.serviceIds(), this.client.id, this.form, this.selectedPurchaseOrders(), this.extraText, this.activity, this.customPaymentDue);
            this.messageService.add({ severity: 'success', summary: 'Factura emitida', detail: `${invoice.invoiceNumber} · CAE ${invoice.cae}`, life: 8000 });
            this.invoiceService.downloadPdf(invoice.id, invoice.invoiceNumber).catch(() => {});
            this.done(invoice);
        } catch (error: any) {
            this.messageService.add({ severity: 'error', summary: 'ARCA', detail: error?.error?.error ?? 'No se pudo emitir la factura.', life: 12000 });
        } finally {
            this.busy = false;
        }
    }

    async register() {
        this.busy = true;
        try {
            const invoice = await this.invoiceService.createInvoice(this.serviceIds(), this.client.id, this.form, this.selectedPurchaseOrders());
            this.messageService.add({ severity: 'success', summary: 'Factura registrada', detail: invoice.invoiceNumber });
            this.done(invoice);
        } catch (error: any) {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: error?.error?.error ?? 'No se pudo registrar la factura.' });
        } finally {
            this.busy = false;
        }
    }

    private done(invoice: any) {
        this.visibleChange.emit(false);
        this.invoiced.emit(invoice);
    }
}
