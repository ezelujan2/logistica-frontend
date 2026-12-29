import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DatePickerModule } from 'primeng/datepicker';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { SkeletonModule } from 'primeng/skeleton';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { TextareaModule } from 'primeng/textarea';
import { TooltipModule } from 'primeng/tooltip';
import { ClientDocument, ClientService } from '../../service/client.service';
import { FileService } from '../../service/file.service';

const MAX_MB = 20;
/** Con cuántos días de anticipación se marca "Vence pronto". */
const SOON_DAYS = 30;

type Status = { label: string; severity: 'success' | 'warn' | 'danger' | 'secondary'; order: number };

const toDay = (d: Date | null) => (d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` : null);
const toDate = (s?: string | null) => (s ? new Date(`${s.slice(0, 10)}T00:00:00`) : null);

/** Contratos y otros archivos del cliente, con su vigencia. Usa el toast de la ficha. */
@Component({
    selector: 'app-client-documents',
    standalone: true,
    imports: [CommonModule, FormsModule, ButtonModule, DatePickerModule, DialogModule, InputTextModule, SkeletonModule, TableModule, TagModule, TextareaModule, TooltipModule],
    template: `
        <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-4">
            <span class="text-sm text-muted-color">Contratos y otros archivos del cliente. Los vigentes aparecen primero.</span>
            <p-button label="Subir contrato" icon="pi pi-upload" size="small" (click)="edit()" />
        </div>

        <p-skeleton *ngIf="loading" height="8rem" />
        <p-table *ngIf="!loading && documents.length" [value]="documents" size="small" styleClass="mobile-cards">
            <ng-template pTemplate="header">
                <tr>
                    <th>Contrato</th>
                    <th>Desde</th>
                    <th>Hasta</th>
                    <th>Estado</th>
                    <th></th>
                </tr>
            </ng-template>
            <ng-template pTemplate="body" let-d>
                <tr class="m-card">
                    <td class="m-title">
                        <button type="button" class="font-medium text-primary cursor-pointer hover:underline text-left bg-transparent border-0 p-0" (click)="open(d)"><i class="pi mr-2" [ngClass]="icon(d)" aria-hidden="true"></i>{{ d.name }}</button>
                        <div *ngIf="d.notes" class="text-sm text-muted-color whitespace-pre-line">{{ d.notes }}</div>
                    </td>
                    <td class="whitespace-nowrap" [attr.data-label]="d.startDate ? 'Desde' : null">{{ d.startDate | date: 'dd/MM/yyyy' : 'UTC' }}</td>
                    <td class="whitespace-nowrap" [attr.data-label]="d.endDate ? 'Hasta' : null">{{ d.endDate | date: 'dd/MM/yyyy' : 'UTC' }}</td>
                    <td><p-tag [value]="status(d).label" [severity]="status(d).severity" /></td>
                    <td class="m-actions text-right whitespace-nowrap">
                        <p-button icon="pi pi-download" [rounded]="true" [text]="true" size="small" pTooltip="Descargar" ariaLabel="Descargar" (click)="download(d)" />
                        <p-button icon="pi pi-pencil" [rounded]="true" [text]="true" size="small" pTooltip="Editar" ariaLabel="Editar" (click)="edit(d)" />
                        <p-button icon="pi pi-trash" [rounded]="true" [text]="true" size="small" severity="danger" pTooltip="Eliminar" ariaLabel="Eliminar" (click)="remove(d)" />
                    </td>
                </tr>
            </ng-template>
        </p-table>
        <div *ngIf="!loading && !documents.length" class="text-center text-muted-color py-10">{{ failed ? 'No se pudieron cargar los contratos.' : 'Todavía no hay contratos cargados.' }}</div>

        <p-dialog [(visible)]="dialog" [style]="{ width: '460px' }" [breakpoints]="{ '500px': '95vw' }" [header]="editing ? 'Editar contrato' : 'Subir contrato'" [modal]="true" [draggable]="false">
            <div class="flex flex-col gap-4">
                <div *ngIf="!editing" class="flex flex-col gap-2">
                    <input #input type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" class="hidden" (change)="choose(input)" />
                    <p-button [label]="file ? 'Cambiar archivo' : 'Elegir archivo'" icon="pi pi-paperclip" [outlined]="true" (click)="input.click()" />
                    <span *ngIf="file" class="text-sm break-all">{{ file.name }}</span>
                    <small class="text-muted-color">PDF, Word o imagen (JPG, PNG), hasta ${MAX_MB} MB.</small>
                </div>
                <div class="flex flex-col gap-2">
                    <label for="d_name">Nombre</label>
                    <input pInputText id="d_name" [(ngModel)]="form.name" placeholder="Ej. Contrato servicio mensual 2027" />
                </div>
                <div class="grid grid-cols-2 gap-3">
                    <div class="flex flex-col gap-2">
                        <label for="d_start">Desde <span class="text-muted-color">(opcional)</span></label>
                        <p-datepicker inputId="d_start" [(ngModel)]="form.startDate" dateFormat="dd/mm/yy" [showClear]="true" appendTo="body" styleClass="w-full" inputStyleClass="w-full" />
                    </div>
                    <div class="flex flex-col gap-2">
                        <label for="d_end">Hasta <span class="text-muted-color">(opcional)</span></label>
                        <p-datepicker inputId="d_end" [(ngModel)]="form.endDate" dateFormat="dd/mm/yy" [showClear]="true" appendTo="body" styleClass="w-full" inputStyleClass="w-full" />
                    </div>
                </div>
                <div class="flex flex-col gap-2">
                    <label for="d_notes">Notas <span class="text-muted-color">(opcional)</span></label>
                    <textarea pTextarea id="d_notes" [(ngModel)]="form.notes" rows="2" placeholder="Ej. Se renueva todos los años"></textarea>
                </div>
                <small *ngIf="error" class="text-red-500" role="alert">{{ error }}</small>
            </div>
            <ng-template pTemplate="footer">
                <p-button label="Cancelar" [text]="true" severity="secondary" [disabled]="saving" (click)="dialog = false" />
                <p-button label="Guardar" icon="pi pi-check" [loading]="saving" (click)="save()" />
            </ng-template>
        </p-dialog>
    `
})
export class ClientDocuments implements OnInit {
    @Input({ required: true }) clientId!: number;
    @Output() countChange = new EventEmitter<number>();

    documents: ClientDocument[] = [];
    loading = true;
    failed = false;

    dialog = false;
    saving = false;
    error: string | null = null;
    editing: ClientDocument | null = null;
    file: File | null = null;
    form: { name: string; startDate: Date | null; endDate: Date | null; notes: string } = { name: '', startDate: null, endDate: null, notes: '' };

    constructor(
        private clientService: ClientService,
        private fileService: FileService,
        private messageService: MessageService
    ) {}

    async ngOnInit() {
        try {
            this.show(await this.clientService.getDocuments(this.clientId));
        } catch {
            this.failed = true;
        } finally {
            this.loading = false;
        }
    }

    status(d: ClientDocument): Status {
        const today = new Date();
        const [now, start, end] = [toDay(today)!, d.startDate?.slice(0, 10), d.endDate?.slice(0, 10)];
        if (end && end < now) return { label: 'Vencido', severity: 'danger', order: 3 };
        if (start && start > now) return { label: 'Todavía no empezó', severity: 'secondary', order: 2 };
        today.setDate(today.getDate() + SOON_DAYS);
        if (end && end <= toDay(today)!) return { label: 'Vence pronto', severity: 'warn', order: 0 };
        return { label: end ? 'Vigente' : 'Vigente, sin vencimiento', severity: 'success', order: 1 };
    }

    icon(d: ClientDocument): string {
        return /\.pdf$/i.test(d.file) ? 'pi-file-pdf' : /\.docx?$/i.test(d.file) ? 'pi-file-word' : 'pi-image';
    }

    private show(documents: ClientDocument[]) {
        this.documents = [...documents].sort((a, b) => this.status(a).order - this.status(b).order || (b.endDate ?? '9999').localeCompare(a.endDate ?? '9999'));
        this.failed = false;
        this.countChange.emit(documents.length);
    }

    choose(input: HTMLInputElement) {
        const file = input.files?.[0];
        input.value = '';
        if (!file) return;
        this.error = null;
        if (!/\.(pdf|docx?|jpe?g|png)$/i.test(file.name)) this.error = 'Tiene que ser un PDF, un Word o una imagen (JPG o PNG).';
        else if (file.size > MAX_MB * 1024 * 1024) this.error = `El archivo supera los ${MAX_MB} MB.`;
        if (this.error) return;
        this.file = file;
        if (!this.form.name.trim()) this.form.name = file.name.replace(/\.[^.]+$/, '');
    }

    edit(d?: ClientDocument) {
        this.editing = d ?? null;
        this.file = null;
        this.error = null;
        this.form = { name: d?.name ?? '', startDate: toDate(d?.startDate), endDate: toDate(d?.endDate), notes: d?.notes ?? '' };
        this.dialog = true;
    }

    async save() {
        this.error = null;
        if (!this.editing && !this.file) this.error = 'Elegí un archivo.';
        else if (!this.form.name.trim()) this.error = 'Poné un nombre para encontrarlo después.';
        if (this.error) return;
        const data = { name: this.form.name, startDate: toDay(this.form.startDate), endDate: toDay(this.form.endDate), notes: this.form.notes };
        this.saving = true;
        try {
            const saved = this.editing ? await this.clientService.updateDocument(this.clientId, this.editing.id, data) : await this.clientService.addDocument(this.clientId, this.file!, data);
            this.show([saved, ...this.documents.filter((d) => d.id !== saved.id)]);
            this.dialog = false;
            this.messageService.add({ severity: 'success', summary: 'Guardado', detail: saved.name, life: 3000 });
        } catch (e: any) {
            this.error = e?.error?.error ?? 'No se pudo guardar.';
        } finally {
            this.saving = false;
        }
    }

    async open(d: ClientDocument) {
        // Un Word no se puede ver en el navegador: se baja.
        if (/\.docx?$/i.test(d.file)) return this.download(d);
        await this.fileService.open('uploads', d.file).catch(() => this.fail('No se pudo abrir el archivo.'));
    }

    async download(d: ClientDocument) {
        await this.fileService.download('uploads', d.file, d.originalName).catch(() => this.fail('No se pudo descargar el archivo.'));
    }

    async remove(d: ClientDocument) {
        if (!confirm(`¿Eliminar "${d.name}"? El archivo se borra y no se puede recuperar desde el sistema.`)) return;
        try {
            await this.clientService.deleteDocument(this.clientId, d.id);
            this.show(this.documents.filter((x) => x.id !== d.id));
        } catch {
            this.fail('No se pudo eliminar.');
        }
    }

    private fail(detail: string) {
        this.messageService.add({ severity: 'error', summary: 'Error', detail });
    }
}
