import { Component, HostListener, OnInit, ViewChild } from '@angular/core';
import { FileService } from '../../service/file.service';
import { InvoiceService, InvoiceForm, emptyInvoiceForm, invoiceFormFrom, isInvoiceFormComplete, isArcaInvoice, hasInvoicePdf } from '../../service/invoice.service';
import { InvoiceBillingDialog } from '../invoices/invoice-billing-dialog';
import { InvoiceNoteDialog } from '../invoices/invoice-note-dialog';
import { InvoiceFields } from './invoice-fields';
import { VoucherService } from '../../service/voucher.service';
import { SurveyService } from '../../service/survey.service';
import { CommonModule } from '@angular/common';
import { firstValueFrom } from 'rxjs';
import { Table, TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { TagModule } from 'primeng/tag';
import { DialogModule } from 'primeng/dialog';
import { FormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { MultiSelectModule } from 'primeng/multiselect';
import { InputNumberModule } from 'primeng/inputnumber';
import { TextareaModule } from 'primeng/textarea';
import { DatePickerModule } from 'primeng/datepicker';
import { CheckboxModule } from 'primeng/checkbox';
import { Service, ServiceService } from '../../service/service.service';
import { ConfigurationService, SystemConfiguration } from '../../service/configuration.service';
import { Client, ClientService } from '../../service/client.service';
import { Driver, DriverService } from '../../service/driver.service';
import { Vehicle, VehicleService } from '../../service/vehicle.service';
import { ToastModule } from 'primeng/toast';
import { MessageService, ConfirmationService, FilterService } from 'primeng/api';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { PrimeNG } from 'primeng/config';
import { TooltipModule } from 'primeng/tooltip';
import { PanelModule } from 'primeng/panel';
import { DividerModule } from 'primeng/divider';
import { ToggleButtonModule } from 'primeng/togglebutton';
import { SelectButtonModule } from 'primeng/selectbutton';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { environment } from '../../../environments/environment';
import { ServiceCalendar } from '../service-calendar/service-calendar';
import { AuthService } from '../../service/auth.service';
import { MoneyPipe, clientTotal, money } from '../../service/money.pipe';
import { AgendaService, AgendaEntry, AvailabilityWarning, ScheduleConflictItem } from '../../service/agenda.service';
import { EXPENSE_TYPE_LABELS, GROUP_STATUS_LABELS, IVA_CONDITION_LABELS, SERVICE_STATUS_LABELS, SERVICE_TYPE_LABELS, labelOf, optionsOf } from '../../service/labels';

/**
 * Filtro de la columna Inicio: [desde, hasta] del calendario en modo rango.
 * Compara por día (sin la hora) e incluye los dos extremos; con un solo día
 * elegido (todavía sin "hasta"), filtra ese día.
 */
export function inDateRange(value: any, range: any): boolean {
    if (!Array.isArray(range) || !range[0]) return true;
    if (!value) return false;
    const day = (d: any) => { const x = new Date(d); return new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime(); };
    const v = day(value), from = day(range[0]), to = day(range[1] ?? range[0]);
    return v >= Math.min(from, to) && v <= Math.max(from, to);
}

@Component({
    selector: 'app-service-list',
    template: `
        <div class="card">
            <p-toast></p-toast>
            <p-confirmDialog></p-confirmDialog>

            <div *ngIf="isCalendarView">
                <app-service-calendar [allServices]="calendarServices" [agenda]="agendaEntries" (editService)="editService($event)" (addServiceDate)="openNewWithDate($event)"></app-service-calendar>
            </div>

            <div *ngIf="!isCalendarView" class="font-semibold text-xl mb-4">Servicios (Viajes)</div>

            <!-- Acciones Masivas -->
            <!-- Acciones Masivas -->
            @if (activeStatusFilter === 'PENDING_DETAILS' || activeStatusFilter === 'PENDING_INVOICE') {
                <div class="flex gap-2 mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800 items-center animate-fadein">
                    @if (selectedServices.length > 0) {
                        <span class="font-bold text-blue-700 dark:text-blue-300">{{selectedServices.length}} seleccionados</span>
                        <p-divider layout="vertical"></p-divider>
                    }

                    <!-- PENDING_DETAILS: Summary Only -->
                    @if (activeStatusFilter === 'PENDING_DETAILS' && selectedServices.length > 0) {
                        <p-button label="Ver Resumen" icon="pi pi-receipt" severity="success" [text]="true" (click)="openSummary()"></p-button>
                    }

                     <!-- PENDING_INVOICE: Billing (Always visible) -->
                    @if (activeStatusFilter === 'PENDING_INVOICE') {
                         <p-button label="Facturar" icon="pi pi-dollar" severity="help" [text]="true" (click)="openBilling()"></p-button>
                    }
                </div>
            }

            <!-- Voucher: available regardless of status (incluso sin chofer/auto asignado) -->
            @if (selectedServices.length > 0) {
                <div class="flex gap-2 mb-4 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl border border-amber-100 dark:border-amber-800 items-center animate-fadein">
                    <span class="font-bold text-amber-700 dark:text-amber-300">{{selectedServices.length}} seleccionados</span>
                    <p-divider layout="vertical"></p-divider>
                    <p-button label="Generar Voucher" icon="pi pi-file-pdf" severity="warn" [text]="true" (click)="generateVoucher()"></p-button>
                    <p-button label="Generar Encuesta" icon="pi pi-star" severity="help" [text]="true" (click)="generateSurveyFromSelection()"></p-button>
                </div>
            }

            <!-- Vista mobile: cards -->
            <div *ngIf="!isCalendarView && isMobile">
                <!-- Barra de búsqueda y acciones -->
                <div class="flex flex-col gap-3 mb-4">
                    <div class="flex gap-2">
                        <p-iconfield styleClass="flex-1">
                            <p-inputicon styleClass="pi pi-search" />
                            <input pInputText type="text" [(ngModel)]="mobileSearchTerm" (ngModelChange)="mobilePageSize = 20" placeholder="Buscar servicios..." class="w-full" />
                        </p-iconfield>
                        <p-button icon="pi pi-plus" (click)="openNew()" />
                    </div>
                </div>

                <!-- Conteo -->
                <div *ngIf="!loading && filteredMobileServices.length > 0" class="text-xs text-gray-400 mb-2 px-1">
                    Mostrando {{ pagedMobileServices.length }} de {{ filteredMobileServices.length }} servicios
                </div>

                <!-- Sin resultados -->
                <div *ngIf="filteredMobileServices.length === 0 && !loading" class="flex flex-col items-center justify-center py-16 text-gray-400">
                    <i class="pi pi-inbox text-5xl mb-3"></i>
                    <span>No hay servicios para mostrar</span>
                </div>

                <!-- Loading skeleton -->
                <div *ngIf="loading" class="flex flex-col gap-3">
                    <div *ngFor="let i of [1,2,3]" class="bg-white dark:bg-surface-800 rounded-2xl p-4 border border-gray-100 dark:border-gray-700 animate-pulse">
                        <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-3"></div>
                        <div class="h-5 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
                        <div class="h-3 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
                    </div>
                </div>

                <!-- Cards -->
                <div *ngIf="!loading" class="flex flex-col gap-3">
                    <div *ngFor="let s of pagedMobileServices"
                         class="rounded-2xl border shadow-sm overflow-hidden transition-all"
                         [ngClass]="isMobileSelected(s)
                             ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-400 dark:border-blue-500'
                             : 'bg-white dark:bg-surface-800 border-gray-100 dark:border-gray-700'">

                        <!-- Header: fecha + estado (toca para seleccionar en modo bulk) -->
                        <div class="flex items-center gap-3 px-4 pt-4 pb-2 cursor-pointer"
                             (click)="(activeStatusFilter === 'PENDING_DETAILS' || activeStatusFilter === 'PENDING_INVOICE') ? toggleMobileSelection(s) : null">
                            <!-- Checkbox visual (solo en modo selección) -->
                            <div *ngIf="activeStatusFilter === 'PENDING_DETAILS' || activeStatusFilter === 'PENDING_INVOICE'"
                                 class="flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors"
                                 [ngClass]="isMobileSelected(s) ? 'bg-blue-600 border-blue-600' : 'border-gray-300 dark:border-gray-600'">
                                <i *ngIf="isMobileSelected(s)" class="pi pi-check text-white" style="font-size: 10px;"></i>
                            </div>
                            <span class="text-xs text-gray-500 font-medium flex-1">
                                {{ s.startDate | date:'dd/MM/yyyy · HH:mm' }}
                                <span *ngIf="clashesOf(s.id).length" class="text-orange-600 dark:text-orange-400 font-semibold ml-1"><i class="pi pi-clone" style="font-size: 10px"></i> Choca con #{{ clashesOf(s.id)[0]!.id }}</span>
                            </span>
                            <p-tag [value]="getMmStatusLabel(s.status)" [severity]="getSeverity(s.status)" styleClass="text-xs" />
                        </div>

                        <!-- Ruta principal -->
                        <div class="px-4 pb-3">
                            <div class="flex items-center gap-2 text-gray-800 dark:text-white font-semibold text-base">
                                <i class="pi pi-map-marker text-blue-500 text-sm flex-shrink-0"></i>
                                <span class="truncate">{{ s.origin }} → {{ s.destination }}</span>
                            </div>
                        </div>

                        <!-- Info secundaria: tipo, chofer, cliente -->
                        <div class="px-4 pb-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500 dark:text-gray-400">
                            <span *ngIf="s.serviceType" class="flex items-center gap-1">
                                <i class="pi pi-tag"></i>{{ getServiceTypeLabel(s.serviceType) }}
                            </span>
                            <span *ngIf="s.currency === 'USD'" class="flex items-center gap-1"><i class="pi pi-dollar"></i>En dólares</span>
                            <button *ngIf="s.linkedToId" type="button" class="flex items-center gap-1 text-primary" (click)="openLinked(s.linkedToId)"><i class="pi pi-link"></i>Viaje #{{ s.linkedToId }}</button>
                            <span *ngIf="s.linkedNames" class="flex items-center gap-1"><i class="pi pi-users"></i>{{ s.payers }} clientes</span>
                            <span *ngIf="s.driverNames" class="flex items-center gap-1">
                                <i class="pi pi-user"></i>{{ s.driverNames }}
                            </span>
                            <span *ngIf="s.clientNames" class="flex items-center gap-1">
                                <i class="pi pi-building"></i>{{ s.clientNames }}
                            </span>
                            <span *ngIf="s.invoiceNumber" class="flex items-center gap-1 text-purple-600 dark:text-purple-400 font-medium">
                                <i class="pi pi-receipt"></i>{{ s.invoiceNumber }}
                            </span>
                        </div>

                        <!-- Footer: grupo + acciones -->
                        <div class="flex items-center justify-between px-3 pb-3 pt-1 border-t border-gray-50 dark:border-gray-700/50">
                            <div class="flex items-center gap-1">
                                <p-tag *ngIf="s.serviceGroup"
                                       [value]="s.serviceGroup.code"
                                       severity="warn"
                                       styleClass="cursor-pointer text-xs"
                                       (click)="openReport(s)">
                                </p-tag>
                            </div>
                            <div class="flex gap-1">
                                <p-button *ngIf="s.serviceGroup"
                                          icon="pi pi-file-pdf"
                                          [rounded]="true" [text]="true"
                                          severity="info" size="small"
                                          (click)="openReport(s)">
                                </p-button>
                                <p-button *ngIf="getNextStatus(s)"
                                          icon="pi pi-arrow-right"
                                          [rounded]="true" [text]="true"
                                          severity="success" size="small"
                                          (click)="advanceStatus(s)">
                                </p-button>
                                <p-button icon="pi pi-pencil"
                                          [rounded]="true" [text]="true"
                                          size="small"
                                          (click)="editService(s)">
                                </p-button>
                                <p-button icon="pi pi-trash"
                                          [rounded]="true" [text]="true"
                                          severity="danger" size="small"
                                          (click)="deleteService(s)">
                                </p-button>
                            </div>
                        </div>
                    </div>

                    <!-- Botón cargar más -->
                    <div *ngIf="filteredMobileServices.length > mobilePageSize"
                         class="flex flex-col items-center gap-1 py-4">
                        <p-button label="Ver más" icon="pi pi-chevron-down" [outlined]="true" size="small"
                                  (click)="mobilePageSize = mobilePageSize + 20"></p-button>
                        <span class="text-xs text-gray-400">{{ filteredMobileServices.length - mobilePageSize }} más</span>
                    </div>
                </div>
            </div>

            <p-table *ngIf="!isCalendarView && !isMobile" #dt1 [value]="services" [(selection)]="selectedServices" dataKey="id" [rows]="50" [rowsPerPageOptions]="[10, 25, 50]" [loading]="loading" [paginator]="true"
                [globalFilterFields]="['route', 'status', 'clientNames', 'serviceGroup.code', 'invoiceNumber']" styleClass="p-datatable-sm" responsiveLayout="stack" breakpoint="960px"
                [rowGroupMode]="isGroupedView ? 'subheader' : undefined"
                [groupRowsBy]="isGroupedView ? 'serviceGroup.code' : ''"
                [customSort]="true" (sortFunction)="sortServices($event)" (onFilter)="onTableFilter()">
                <ng-template pTemplate="groupheader" let-service>
                    <tr pRowGroupHeader>
                        <td colspan="9" class="bg-gray-100 dark:bg-gray-800 font-bold">
                            <div class="flex items-center gap-2">
                                <i class="pi pi-folder text-lg"></i>
                                <span class="vertical-align-middle text-lg ml-2">{{service.serviceGroup?.code || 'Servicios Sin Agrupar'}}</span>
                                <!-- El admin puede corregir el estado del grupo entero a mano; el resto
                                     sólo lo ve. Cambiarlo arrastra a todos los servicios, así que pide confirmación. -->
                                <p-select *ngIf="service.serviceGroup && authService.hasPermission('forceServiceStatus')"
                                          [options]="groupStatuses" [ngModel]="service.serviceGroup.status"
                                          (ngModelChange)="confirmGroupStatusChange(service.serviceGroup, $event)"
                                          optionLabel="label" optionValue="value" appendTo="body"
                                          size="small" styleClass="ml-2" pTooltip="Estado del grupo" tooltipPosition="top"></p-select>
                                <p-tag *ngIf="service.serviceGroup && !authService.hasPermission('forceServiceStatus')" [value]="getGroupStatusLabel(service.serviceGroup.status)" severity="info" class="ml-2"></p-tag>
                                <p-button *ngIf="service.serviceGroup" icon="pi pi-pencil" [rounded]="true" [text]="true" size="small" severity="secondary" (click)="openEditGroupNotes(service.serviceGroup)" pTooltip="Editar notas y OC del reporte" tooltipPosition="top" styleClass="p-0 w-8 h-8 ml-2"></p-button>
                                <p-button *ngIf="service.serviceGroup && authService.hasPermission('viewServiceHistory')" icon="pi pi-history" [rounded]="true" [text]="true" size="small" severity="secondary" (click)="openGroupHistory(service.serviceGroup)" pTooltip="Historial de estados del reporte" tooltipPosition="top" styleClass="p-0 w-8 h-8"></p-button>

                                <!-- Los botones dependen del estado del REPORTE, que es contra lo que
                                     valida el backend. Antes miraban el estado del primer servicio de la
                                     lista y mostraban "Pagado" en reportes que todavía no estaban en
                                     pendiente de pago: el backend lo rechazaba a quien no fuera admin. -->
                                <div class="ml-auto flex gap-2 items-center" *ngIf="service.serviceGroup">
                                     <p-button *ngIf="['PENDING_INVOICE', 'INVOICED', 'GENERATED'].includes(service.serviceGroup.status)"
                                               label="Pendiente Pago" size="small" [outlined]="true" severity="warn"
                                               (click)="changeGroupStatus(service.serviceGroup.code, 'PAYMENT_PENDING')"></p-button>

                                     <p-button *ngIf="service.serviceGroup.status === 'PAYMENT_PENDING'"
                                               label="Pagado" size="small" [outlined]="true" severity="success"
                                               (click)="changeGroupStatus(service.serviceGroup.code, 'PAID')"></p-button>
                                </div>
                            </div>
                        </td>
                    </tr>
                </ng-template>
                <ng-template pTemplate="caption">
                    <div class="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0">
                        <div class="flex items-center gap-2">
                            <span class="text-xl font-bold">{{ getHeaderTitle() }}</span>
                            <p-button label="Limpiar Filtros" icon="pi pi-filter-slash" [outlined]="!hasActiveTableFilters()" [severity]="hasActiveTableFilters() ? 'warn' : 'secondary'" size="small" (click)="clear(dt1)" />
                            <p-select *ngIf="usesPeriod()" [options]="periodOptions" [(ngModel)]="selectedPeriod" (onChange)="loadAllData()"
                                      optionLabel="label" optionValue="value" size="small" appendTo="body"
                                      pTooltip="Qué servicios traer, según la fecha de inicio" tooltipPosition="top"></p-select>
                        </div>
                        <div class="flex flex-col md:flex-row gap-2 w-full md:w-auto">
                            <!-- Toggle Group View (Always Visible) -->
                            <p-toggleButton [(ngModel)]="isGroupedView" onLabel="Agrupado" offLabel="Desagrupado"
                                            onIcon="pi pi-list" offIcon="pi pi-align-justify"
                                            (onChange)="toggleGroupView()"
                                            styleClass="w-full md:w-auto"></p-toggleButton>

                            <p-button label="Nuevo Servicio" icon="pi pi-plus" (click)="openNew()" styleClass="w-full md:w-auto" />
                            <p-button label="Configuración" icon="pi pi-cog" severity="secondary" (click)="openConfig()" styleClass="w-full md:w-auto" />
                            <p-iconfield styleClass="w-full md:w-auto">
                                <p-inputicon styleClass="pi pi-search" />
                                <input pInputText type="text" (input)="dt1.filterGlobal($any($event.target).value, 'contains')" placeholder="Buscar..." class="w-full md:w-auto" />
                            </p-iconfield>
                        </div>
                    </div>
                </ng-template>
                <ng-template pTemplate="header">
                    <tr class="text-sm">
                        <th style="width: 3rem"><p-tableHeaderCheckbox></p-tableHeaderCheckbox></th>
                        <th pSortableColumn="startDate" style="min-width: 10rem">
                            <div class="flex items-center gap-2">
                                Inicio <p-sortIcon field="startDate" />
                                <!-- Rango de días: un clic elige un solo día, dos clics un rango (ambos días incluidos). -->
                                <p-columnFilter field="startDate" matchMode="rangoFechas" display="menu" [showMatchModes]="false" [showOperator]="false" [showAddButton]="false">
                                    <ng-template pTemplate="filter" let-value let-filter="filterCallback">
                                        <p-datepicker [ngModel]="value" (ngModelChange)="filter($event)" selectionMode="range" [inline]="true" [readonlyInput]="true" dateFormat="dd/mm/yy"></p-datepicker>
                                        <div class="text-xs text-muted-color mt-2">Un día, o tocá dos días para un rango.</div>
                                    </ng-template>
                                </p-columnFilter>
                            </div>
                        </th>
                        <th pSortableColumn="serviceType" style="min-width: 8rem">Tipo <p-sortIcon field="serviceType" /></th>
                        <th pSortableColumn="route" style="min-width: 15rem">
                             <div class="flex items-center gap-2">
                                Trayecto <p-sortIcon field="route" />
                                <p-columnFilter type="text" field="route" display="menu" [showAddButton]="false"></p-columnFilter>
                            </div>
                        </th>
                        <th style="min-width: 10rem">Detalles</th>
                        <th style="min-width: 8rem">
                             <div class="flex items-center gap-2">
                                Grupo
                                <p-columnFilter type="text" field="serviceGroup.code" display="menu" [showAddButton]="false"></p-columnFilter>
                            </div>
                        </th>
                        <th style="min-width: 10rem">
                             <div class="flex items-center gap-2">
                                Nro Factura
                                <p-columnFilter type="text" field="invoiceNumber" display="menu" [showAddButton]="false"></p-columnFilter>
                            </div>
                        </th>
                        <th pSortableColumn="clientNames" style="min-width: 10rem">
                             <div class="flex items-center gap-2">
                                Clientes <p-sortIcon field="clientNames" />
                                <p-columnFilter field="clientNames" matchMode="in" display="menu" [showMatchModes]="false" [showOperator]="false" [showAddButton]="false">
                                    <ng-template pTemplate="filter" let-value let-filter="filterCallback">
                                        <p-multiSelect [ngModel]="value" [options]="clientFilterOptions" placeholder="Tipos" (onChange)="filter($event.value)" optionLabel="name" optionValue="value" appendTo="body" display="chip">
                                             <ng-template let-option pTemplate="item">
                                                <div class="inline-block vertical-align-middle">
                                                    <span>{{option.name}}</span>
                                                </div>
                                            </ng-template>
                                        </p-multiSelect>
                                    </ng-template>
                                </p-columnFilter>
                            </div>
                        </th>
                        <th pSortableColumn="driverNames" style="min-width: 10rem">
                            <div class="flex items-center gap-2">
                                Choferes <p-sortIcon field="driverNames" />
                                 <p-columnFilter field="driverNames" matchMode="in" display="menu" [showMatchModes]="false" [showOperator]="false" [showAddButton]="false">
                                    <ng-template pTemplate="filter" let-value let-filter="filterCallback">
                                        <p-multiSelect [ngModel]="value" [options]="driverFilterOptions" placeholder="Tipos" (onChange)="filter($event.value)" optionLabel="name" optionValue="value" appendTo="body" display="chip">
                                             <ng-template let-option pTemplate="item">
                                                <div class="inline-block vertical-align-middle">
                                                    <span>{{option.name}}</span>
                                                </div>
                                            </ng-template>
                                        </p-multiSelect>
                                    </ng-template>
                                </p-columnFilter>
                            </div>
                        </th>
                        <th style="min-width: 10rem">
                            <div class="flex items-center gap-2">
                                Estado
                                <p-columnFilter field="status" matchMode="in" display="menu" [showMatchModes]="false" [showOperator]="false" [showAddButton]="false">
                                    <ng-template pTemplate="filter" let-value let-filter="filterCallback">
                                        <p-multiSelect [ngModel]="value" [options]="statuses" placeholder="Todos" (onChange)="filter($event.value)" optionLabel="label" optionValue="value" appendTo="body">
                                            <ng-template let-option pTemplate="item">
                                                <div class="inline-block vertical-align-middle">
                                                    <p-tag [value]="option.label" [severity]="getSeverity(option.value)"></p-tag>
                                                </div>
                                            </ng-template>
                                        </p-multiSelect>
                                    </ng-template>
                                </p-columnFilter>
                            </div>
                        </th>
                        <th>Acciones</th>
                    </tr>
                </ng-template>
                <ng-template pTemplate="body" let-service>
                    <tr>
                        <td><p-tableCheckbox [value]="service"></p-tableCheckbox></td>
                        <td class="whitespace-nowrap">
                            {{ service.startDate | date:'dd/MM/yyyy HH:mm' }}
                            <i *ngIf="clashesOf(service.id).length" class="pi pi-clone text-orange-500 ml-1 cursor-help" [pTooltip]="clashText(service.id)" tooltipPosition="top" [attr.aria-label]="clashText(service.id)"></i>
                        </td>
                        <td>
                            <div class="flex flex-col items-start gap-1">
                                <p-tag [value]="getServiceTypeLabel(service.serviceType)" severity="info"></p-tag>
                                <span *ngIf="service.currency === 'USD'" class="text-xs text-muted-color whitespace-nowrap"><i class="pi pi-dollar mr-1" style="font-size: 10px" aria-hidden="true"></i>En dólares</span>
                                <button *ngIf="service.linkedToId" type="button" class="text-xs text-primary whitespace-nowrap cursor-pointer hover:underline" (click)="openLinked(service.linkedToId)" [pTooltip]="'Paga una parte del viaje de ' + linkedNames(service.linkedTo)" tooltipPosition="top"><i class="pi pi-link mr-1" style="font-size: 10px" aria-hidden="true"></i>Viaje #{{ service.linkedToId }}</button>
                                <span *ngIf="service.linkedNames" class="text-xs text-muted-color whitespace-nowrap" [pTooltip]="'También pagan: ' + service.linkedNames" tooltipPosition="top"><i class="pi pi-users mr-1" style="font-size: 10px" aria-hidden="true"></i>{{ service.payers }} clientes</span>
                            </div>
                        </td>
                        <td>{{ service.route }}</td>
                        <td>{{ service.details }}</td>
                        <td>
                            <div *ngIf="service.serviceGroup" class="flex align-items-center gap-2">
                                <p-tag [value]="service.serviceGroup.code" severity="warn" styleClass="cursor-pointer hover:bg-orange-600 transition-colors" (click)="openReport(service)" pTooltip="Ver Reporte (PDF)" tooltipPosition="top"></p-tag>
                                <p-button icon="pi pi-pencil" [rounded]="true" [text]="true" size="small" (click)="openEditGroupNotes(service.serviceGroup)" pTooltip="Editar notas y OC del reporte" tooltipPosition="top" styleClass="p-0 w-8 h-8"></p-button>
                            </div>
                            <span *ngIf="!service.serviceGroup" class="text-gray-400">-</span>
                        </td>
                        <td>
                            <div class="flex items-center gap-2">
                                <div *ngIf="service.invoiceNumber" class="flex flex-col">
                                    <span class="font-semibold text-purple-600 dark:text-purple-400 whitespace-nowrap">{{ service.invoiceNumber }}</span>
                                    <span *ngIf="service.invoice?.clientReference" class="text-xs text-muted-color">{{ service.invoice.clientReference }}</span>
                                </div>
                                <span *ngIf="!service.invoiceNumber" class="text-gray-400">-</span>
                                <p-button *ngIf="service.invoiceId && !isArcaInvoice(service.invoice)" icon="pi pi-pencil" [rounded]="true" [text]="true" size="small" (click)="openEditInvoice(service)" pTooltip="Editar factura" tooltipPosition="top" styleClass="p-0 w-8 h-8"></p-button>
                                <p-button *ngIf="hasInvoicePdf(service.invoice)" icon="pi pi-file-pdf" [rounded]="true" [text]="true" size="small" (click)="downloadInvoicePdf(service.invoice)" pTooltip="Descargar factura (PDF)" tooltipPosition="top" styleClass="p-0 w-8 h-8"></p-button>
                                <ng-container *ngIf="isArcaInvoice(service.invoice)">
                                    <p-button icon="pi pi-file-edit" [rounded]="true" [text]="true" size="small" (click)="openNote(service.invoice)" pTooltip="Nota de crédito o débito" tooltipPosition="top" styleClass="p-0 w-8 h-8"></p-button>
                                </ng-container>
                            </div>
                        </td>
                        <td>
                            {{ service.clientNames }}
                        </td>
                        <td>
                            {{ service.driverNames }}
                        </td>
                        <td><p-tag [value]="getMmStatusLabel(service.status)" [severity]="getSeverity(service.status)" /></td>
                        <td>
                            <!-- View Report -->
                            <p-button *ngIf="service.serviceGroup"
                                      icon="pi pi-file-pdf"
                                      [rounded]="true"
                                      [text]="true"
                                      severity="info"
                                      (click)="openReport(service)"
                                      pTooltip="Ver Reporte Generado"
                                      tooltipPosition="left">
                            </p-button>

                            <!-- Facturas y notas del reporte (también las anuladas) -->
                            <p-button *ngIf="service.serviceGroup?.code"
                                      icon="pi pi-receipt"
                                      [rounded]="true"
                                      [text]="true"
                                      severity="secondary"
                                      [routerLink]="['/app/invoices']"
                                      [queryParams]="{ q: service.serviceGroup.code }"
                                      pTooltip="Facturas y notas del reporte"
                                      tooltipPosition="left">
                            </p-button>

                            <p-button *ngIf="getNextStatus(service)"
                                      icon="pi pi-arrow-right"
                                      [rounded]="true"
                                      [text]="true"
                                      severity="success"
                                      (click)="advanceStatus(service)"
                                      [pTooltip]="'Avanzar a ' + getMmStatusLabel(getNextStatus(service) || '')"
                                      tooltipPosition="left">
                            </p-button>
                            <p-button *ngIf="authService.hasPermission('viewServiceHistory')" icon="pi pi-history" [rounded]="true" [text]="true" severity="secondary" (click)="openServiceHistory(service)" pTooltip="Historial del servicio" tooltipPosition="left" />
                            <p-button icon="pi pi-pencil" [rounded]="true" [text]="true" (click)="editService(service)" />
                            <p-button icon="pi pi-trash" [rounded]="true" [text]="true" severity="danger" (click)="deleteService(service)" />
                        </td>
                    </tr>
                </ng-template>
            </p-table>

            <p-dialog [(visible)]="serviceDialog" [style]="{ width: '900px', 'max-width': '95vw' }" header="Detalles del Servicio" [modal]="true" styleClass="p-fluid" [maximizable]="true" [focusOnShow]="false">
                <ng-template pTemplate="content">
                    <!-- La parte de otro cliente: el viaje (km, chofer, auto) está en el principal -->
                    <div *ngIf="isLinked" class="flex flex-wrap items-center gap-2 p-3 mb-4 rounded-lg border border-blue-200 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-800 text-sm text-blue-800 dark:text-blue-200">
                        <i class="pi pi-link"></i>
                        <span class="flex-1">Es la parte que paga este cliente del <b>viaje #{{ service.linkedToId }}</b> ({{ linkedNames(service.linkedTo) }}). La fecha, el recorrido, el detalle, los km, el chofer y el auto se cargan en ese servicio. Los comentarios son de cada cliente.<ng-container *ngIf="service.status === 'CREATED'"> Cuando ese pase a Pendiente, este pasa solo.</ng-container></span>
                        <p-button label="Abrir el principal" icon="pi pi-external-link" size="small" [outlined]="true" (click)="openLinked(service.linkedToId)" />
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

                        <!-- Columna Izquierda: General y Trayecto -->
                        <div class="flex flex-col gap-4">
                            <p-panel header="Información General" styleClass="mb-3">
                                <div class="flex flex-col gap-4">
                                    <div class="flex gap-4">
                                        <div class="flex flex-col gap-2 flex-1">
                                            <label for="startDate">Fecha Inicio</label>
                                            <p-datepicker [(ngModel)]="service.startDate" [disabled]="isLinked" [showTime]="true" dateFormat="dd/mm/yy" appendTo="body" styleClass="w-full" [style]="{'width':'100%'}" inputStyleClass="w-full" (onSelect)="onStartDateSelect($event)" (ngModelChange)="refreshAvailability()"></p-datepicker>
                                        </div>
                                        <div class="flex flex-col gap-2 flex-1">
                                            <label for="endDate">Fecha Fin</label>
                                            <p-datepicker [(ngModel)]="service.endDate" [disabled]="isLinked" [showTime]="true" dateFormat="dd/mm/yy" appendTo="body" styleClass="w-full" [style]="{'width':'100%'}" inputStyleClass="w-full" (ngModelChange)="refreshAvailability()"></p-datepicker>
                                        </div>
                                    </div>
                                    <div class="flex flex-col gap-2">
                                        <label for="serviceType">Tipo de Servicio</label>
                                        <p-select [options]="serviceTypes" [(ngModel)]="service.serviceType" [disabled]="billedLocked || isLinked" optionLabel="label" optionValue="value" appendTo="body" styleClass="w-full"></p-select>
                                    </div>
                                    <div class="flex flex-col gap-2">
                                        <label for="status">Estado</label>
                                        <p-select [options]="statuses" [(ngModel)]="service.status" optionLabel="label" optionValue="value" appendTo="body" styleClass="w-full" [disabled]="!authService.hasPermission('forceServiceStatus')"></p-select>
                                    </div>
                                    <div class="flex flex-col gap-2">
                                        <span id="currencyLabel">Moneda</span>
                                        <p-selectButton [options]="currencyOptions" [(ngModel)]="service.currency" (onChange)="onCurrencyChange()" [disabled]="!!currencyLock" [allowEmpty]="false" optionLabel="label" optionValue="value" ariaLabelledBy="currencyLabel"></p-selectButton>
                                        <small *ngIf="currencyLock" class="text-muted-color">{{ currencyLock }}</small>
                                        <small *ngIf="isUsd && !currencyLock" class="text-muted-color">En dólares: monto cerrado, no se factura y no suma en las estadísticas en pesos.</small>
                                    </div>
                                    <div class="flex flex-col gap-2" *ngIf="!isUsd">
                                        <label for="billingType">Tipo de Facturación</label>
                                        <p-select [options]="billingTypes" [(ngModel)]="service.billingType" [disabled]="billedLocked" optionLabel="label" optionValue="value" appendTo="body" styleClass="w-full"></p-select>
                                    </div>
                                    <div class="flex flex-col gap-2" *ngIf="!isUsd && !isLinked">
                                        <label for="selectedConfig">Tarifa a Aplicar</label>
                                        <p-select [options]="configs" [(ngModel)]="selectedConfig" [disabled]="billedLocked" optionLabel="name" appendTo="body" styleClass="w-full" (onChange)="onConfigSelected($event)" placeholder="Elegir Tarifa..."></p-select>
                                    </div>
                                </div>
                            </p-panel>

                            <p-panel header="Trayecto">
                                <div class="flex flex-col gap-4">
                                    <div class="flex flex-col gap-2">
                                        <label for="origin">Origen</label>
                                        <input type="text" pInputText id="origin" [(ngModel)]="service.origin" [disabled]="isLinked" class="w-full" />
                                    </div>
                                    <div class="flex flex-col gap-2">
                                        <label for="destination">Destino</label>
                                        <input type="text" pInputText id="destination" [(ngModel)]="service.destination" [disabled]="isLinked" class="w-full" />
                                    </div>
                                    <div class="flex flex-col gap-2">
                                        <label for="vehicleTypeRequested">Tipo de Vehículo (para Voucher)</label>
                                        <p-select [options]="vehicleTypes" [(ngModel)]="service.vehicleTypeRequested" [disabled]="isLinked" appendTo="body" styleClass="w-full" placeholder="Sin especificar" [showClear]="true"></p-select>
                                    </div>
                                    <div class="grid grid-cols-12 gap-4" *ngIf="service.serviceType !== 'OTHER' && !isLinked">
                                        <div class="col-span-12 md:col-span-4 flex flex-col gap-2">
                                            <label for="kmTraveled">KM Recorridos</label>
                                            <p-inputNumber [(ngModel)]="service.kmTraveled" [disabled]="billedLocked" mode="decimal" [minFractionDigits]="2" styleClass="w-full" inputStyleClass="w-full"></p-inputNumber>
                                        </div>
                                        <div class="col-span-12 md:col-span-4 flex flex-col gap-2">
                                            <label for="extraKmTraveled">KM Extra (Cliente)</label>
                                            <p-inputNumber [(ngModel)]="service.extraKmTraveled" [disabled]="billedLocked" mode="decimal" [minFractionDigits]="2" styleClass="w-full" inputStyleClass="w-full"></p-inputNumber>
                                        </div>
                                        <div class="col-span-12 md:col-span-4 flex flex-col gap-2">
                                            <label for="waitingHours">Horas de Espera</label>
                                            <p-inputNumber [(ngModel)]="service.waitingHours" [disabled]="billedLocked" mode="decimal" [minFractionDigits]="2" styleClass="w-full" inputStyleClass="w-full"></p-inputNumber>
                                        </div>
                                    </div>

                                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4" *ngIf="service.serviceType === 'OTHER' && !isUsd && !isLinked">
                                         <div class="flex flex-col gap-2">
                                             <label for="finalAmount">Monto Final Acordado (Cliente)</label>
                                             <p-inputNumber [(ngModel)]="service.kmPriceOverride" [disabled]="billedLocked" mode="currency" currency="ARS" locale="es-AR" styleClass="w-full" placeholder="Monto total cliente"></p-inputNumber>
                                         </div>
                                         <div class="flex flex-col gap-2">
                                             <label for="finalDriverAmount">Monto Final (Chofer)</label>
                                             <p-inputNumber [(ngModel)]="service.driverKmPriceOverride" mode="currency" currency="ARS" locale="es-AR" styleClass="w-full" placeholder="Monto total chofer"></p-inputNumber>
                                         </div>
                                         <div class="col-span-2">
                                             <small class="text-gray-500">Para servicios tipo 'Otro', estos montos son fijos.</small>
                                         </div>
                                    </div>
                                    <div class="flex flex-col gap-2">
                                        <label for="details">Detalles Adicionales</label>
                                        <textarea pTextarea [(ngModel)]="service.details" [disabled]="isLinked" rows="3" class="w-full"></textarea>
                                    </div>
                                     <div class="flex flex-col gap-2 mt-4">
                                         <label for="notes" class="font-bold text-blue-600 dark:text-blue-400">Comentarios (Visibles en el Reporte PDF)</label>
                                         <textarea pTextarea [(ngModel)]="service.notes" rows="3" class="w-full border-blue-200 focus:border-blue-400" placeholder="Ej: Demora en la carga, desvio de ruta, etc."></textarea>
                                     </div>

                                </div>
                            </p-panel>
                        </div>

                        <!-- Columna Derecha: Relaciones y Costos -->
                        <div class="flex flex-col gap-4">
                            <p-panel header="Asignaciones" styleClass="mb-3">
                                <div class="flex flex-col gap-4">
                                    <div class="flex flex-col gap-2">
                                        <div class="flex items-center justify-between gap-2">
                                            <label for="clientIds">Clientes</label>
                                            <p-button *ngIf="!isLinked && !service.linkedServices?.length && !extraClients.length" label="Otro cliente" icon="pi pi-plus" size="small" [text]="true" severity="secondary" styleClass="!p-0" (click)="addExtraClient()" pTooltip="Otro cliente paga una parte del viaje" tooltipPosition="top"></p-button>
                                        </div>
                                        <p-multiSelect #clientMulti inputId="clientIds" [options]="clientsList" [(ngModel)]="service.clientIds" [disabled]="billedLocked" optionLabel="name" optionValue="id" placeholder="Seleccionar Clientes" display="chip" appendTo="body" styleClass="w-full" (onChange)="clientMulti.hide()"></p-multiSelect>
                                    </div>
                                    <div class="flex flex-col gap-2" *ngIf="!isLinked">
                                        <div class="flex items-center justify-between gap-2">
                                            <label for="driverIds">Chofer</label>
                                            <p-button *ngIf="!showSecondDriver && !service.secondDriverId" label="Segundo chofer" icon="pi pi-plus" size="small" [text]="true" severity="secondary" styleClass="!p-0" (click)="showSecondDriver = true"></p-button>
                                        </div>
                                        <p-multiSelect #driverMulti inputId="driverIds" [options]="driversList" [(ngModel)]="service.driverIds" optionLabel="name" optionValue="id" placeholder="Seleccionar Chofer" display="chip" appendTo="body" styleClass="w-full" [selectionLimit]="1" [showToggleAll]="false" (onChange)="driverMulti.hide(); refreshAvailability()"></p-multiSelect>
                                    </div>
                                    <!-- Segundo chofer: cobra lo suyo, en su propia liquidación -->
                                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4" *ngIf="!isLinked && (showSecondDriver || service.secondDriverId)">
                                        <div class="flex flex-col gap-2">
                                            <label for="secondDriverId">Segundo chofer</label>
                                            <p-select [options]="secondDriverOptions" [(ngModel)]="service.secondDriverId" inputId="secondDriverId" [disabled]="!!service.secondSettlementId" optionLabel="name" optionValue="id" [showClear]="true" [filter]="true" filterBy="name" placeholder="Elegir chofer" appendTo="body" styleClass="w-full" (onChange)="showSecondDriver = !!$event.value; refreshAvailability()"></p-select>
                                        </div>
                                        <div class="flex flex-col gap-2" *ngIf="service.secondDriverId">
                                            <label for="secondDriverAmount">Cobra el segundo chofer</label>
                                            <p-inputNumber [(ngModel)]="service.secondDriverAmount" inputId="secondDriverAmount" mode="currency" [currency]="driverCur" [currencyDisplay]="driverCur === 'USD' ? 'code' : 'symbol'" locale="es-AR" [min]="0" [placeholder]="'Igual que el primero'" styleClass="w-full" inputStyleClass="w-full"></p-inputNumber>
                                            <small class="text-muted-color">Vacío: cobra lo mismo que el primero.</small>
                                        </div>
                                    </div>
                                    <div class="flex flex-col gap-2" *ngIf="!isLinked">
                                        <label>Autos</label>
                                        <p-multiSelect #vehicleMulti [options]="vehiclesList" [(ngModel)]="service.vehicleIds" optionLabel="plate" optionValue="id" placeholder="Seleccionar Autos" display="chip" appendTo="body" styleClass="w-full" (onChange)="vehicleMulti.hide(); refreshAvailability()">
                                            <ng-template let-car pTemplate="item">
                                                <div class="flex align-items-center gap-2">
                                                    <span>{{ car.plate }} - {{ car.model }}</span>
                                                </div>
                                            </ng-template>
                                        </p-multiSelect>
                                    </div>
                                    <!-- Choque con otro servicio: mismo chofer o auto en un horario que se pisa. No impide guardar. -->
                                    <div *ngIf="serviceClashes().length" class="rounded-lg border border-orange-300 bg-orange-50 dark:bg-orange-950/40 dark:border-orange-700 px-3 py-2 text-sm">
                                        <div class="font-semibold text-orange-800 dark:text-orange-300 flex items-center gap-2">
                                            <i class="pi pi-clone"></i>Choca con otro servicio
                                        </div>
                                        <ul class="m-0 mt-1 pl-5 list-disc text-orange-900 dark:text-orange-200">
                                            <li *ngFor="let w of serviceClashes()">{{ w.text }} · {{ warningWhen(w) }}</li>
                                        </ul>
                                        <div class="text-xs mt-1 text-orange-800 dark:text-orange-300">Revisá los horarios. Si es correcto (por ejemplo, uno termina justo antes), se puede guardar igual.</div>
                                    </div>
                                    <!-- Aviso de agenda: auto o chofer no disponible. No impide guardar. -->
                                    <div *ngIf="agendaWarnings().length" class="rounded-lg border border-amber-300 bg-amber-50 dark:bg-amber-950/40 dark:border-amber-700 px-3 py-2 text-sm">
                                        <div class="font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2">
                                            <i class="pi pi-exclamation-triangle"></i>No disponible en ese horario
                                        </div>
                                        <ul class="m-0 mt-1 pl-5 list-disc text-amber-900 dark:text-amber-200">
                                            <li *ngFor="let w of agendaWarnings()">{{ w.text }} · {{ warningWhen(w) }}<span *ngIf="w.createdBy"> (lo cargó {{ w.createdBy }})</span></li>
                                        </ul>
                                        <div class="text-xs mt-1 text-amber-800 dark:text-amber-300">Es sólo un aviso: se puede guardar igual.</div>
                                    </div>
                                </div>
                            </p-panel>

                            <!-- Otros clientes que pagan una parte del mismo viaje -->
                            <p-panel header="Otros clientes del viaje" styleClass="mb-3" *ngIf="!isLinked && (service.linkedServices?.length || extraClients.length)">
                                <div class="flex flex-col gap-3">
                                    <div *ngFor="let l of service.linkedServices ?? []" class="flex flex-wrap items-center gap-2 text-sm">
                                        <i class="pi pi-link text-muted-color"></i>
                                        <span class="flex-1"><b>{{ linkedNames(l) }}</b> paga {{ linkedTotal(l) | money: l.currency }}<ng-container *ngIf="+l.client_share_percentage < 100"> ({{ +l.client_share_percentage | number: '1.0-2' }}% del viaje)</ng-container> · {{ getMmStatusLabel(l.status) }}</span>
                                        <p-button [label]="'Abrir #' + l.id" size="small" [text]="true" (click)="openLinked(l.id)" />
                                    </div>
                                    <div *ngFor="let c of extraClients; let i = index" class="flex flex-col gap-3 p-3 rounded-lg border border-surface" role="group" [attr.aria-label]="'Otro cliente ' + (i + 1)">
                                        <div class="flex items-center gap-2">
                                            <p-select [options]="extraClientOptions(i)" [(ngModel)]="c.clientId" [inputId]="'extraClientId' + i" ariaLabel="Cliente" optionLabel="name" optionValue="id" [filter]="true" filterBy="name" placeholder="Elegir cliente" appendTo="body" styleClass="w-full" class="flex-1 min-w-0"></p-select>
                                            <p-button icon="pi pi-times" size="small" [text]="true" [rounded]="true" severity="secondary" ariaLabel="Quitar este cliente" pTooltip="Quitar" tooltipPosition="top" (click)="extraClients.splice(i, 1)"></p-button>
                                        </div>
                                        <div class="flex flex-wrap items-center gap-2">
                                            <p-selectButton [options]="shareModes" [(ngModel)]="c.mode" (onChange)="c.value = null" [allowEmpty]="false" optionLabel="label" optionValue="value" size="small"></p-selectButton>
                                            <p-inputNumber *ngIf="c.mode === 'PERCENT'" [(ngModel)]="c.value" [inputId]="'extraClientValue' + i" ariaLabel="Porcentaje del viaje" suffix="%" locale="es-AR" [min]="0" [max]="100" [maxFractionDigits]="2" placeholder="% del viaje" class="flex-1 min-w-0" styleClass="w-full" inputStyleClass="w-full"></p-inputNumber>
                                            <p-inputNumber *ngIf="c.mode === 'AMOUNT'" [(ngModel)]="c.value" [inputId]="'extraClientValue' + i" [ariaLabel]="isUsd ? 'Monto' : 'Monto sin IVA'" mode="currency" [currency]="cur" [currencyDisplay]="isUsd ? 'code' : 'symbol'" locale="es-AR" [min]="0" [placeholder]="isUsd ? 'Monto' : 'Monto sin IVA'" class="flex-1 min-w-0" styleClass="w-full" inputStyleClass="w-full"></p-inputNumber>
                                        </div>
                                        <p-select *ngIf="!isUsd" [options]="billingTypes" [(ngModel)]="c.billingType" [inputId]="'extraClientBilling' + i" ariaLabel="Tipo de facturación" optionLabel="label" optionValue="value" placeholder="Se factura igual que el principal" [showClear]="true" appendTo="body" styleClass="w-full"></p-select>
                                    </div>
                                    <div class="flex flex-wrap items-center justify-between gap-2">
                                        <p-button label="Agregar otro cliente" icon="pi pi-plus" size="small" [text]="true" (click)="addExtraClient()"></p-button>
                                        <p-button *ngIf="extraClients.length" label="Partes iguales" icon="pi pi-equals" size="small" [text]="true" severity="secondary" (click)="splitEvenly()"></p-button>
                                    </div>
                                    <!-- Cómo queda repartido -->
                                    <div *ngIf="extraClients.length" class="flex flex-col gap-1 text-sm p-3 rounded-lg bg-surface-100 dark:bg-surface-800" aria-live="polite">
                                        <div class="flex justify-between gap-3 pb-1 border-b border-surface">
                                            <span>Total del viaje</span>
                                            <b class="whitespace-nowrap">{{ tripNet | money: cur }}</b>
                                        </div>
                                        <div *ngFor="let r of extraClientsSplit; trackBy: trackIndex" class="flex justify-between gap-3">
                                            <span class="truncate">{{ r.name }}</span>
                                            <b class="whitespace-nowrap" [class.text-red-500]="r.amount < 0">{{ r.amount | money: cur }}</b>
                                        </div>
                                        <small class="text-muted-color">{{ isUsd ? '' : 'Sin IVA. ' }}Lo que pagan los otros clientes sale del total; el principal paga el resto.</small>
                                    </div>
                                </div>
                            </p-panel>

                            <!-- Servicio en dólares: montos cerrados, sin tarifas ni IVA -->
                            <p-panel header="Precio en USD" *ngIf="isUsd">
                                <div class="flex flex-wrap items-center gap-x-3 gap-y-2 mb-4" *ngIf="!isLinked">
                                    <span id="driverCurrencyLabel">{{ service.secondDriverId ? 'A los choferes les pago en' : 'Al chofer le pago en' }}</span>
                                    <p-selectButton [options]="driverCurrencyOptions" [(ngModel)]="service.driverInPesos" (onChange)="service.usdDriverAmount = null; service.secondDriverAmount = null" [disabled]="driverSettled" [allowEmpty]="false" optionLabel="label" optionValue="value" size="small" ariaLabelledBy="driverCurrencyLabel"></p-selectButton>
                                    <small *ngIf="driverSettled" class="text-muted-color">No se puede cambiar: ya está en una liquidación.</small>
                                </div>
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div class="flex flex-col gap-2">
                                        <label for="usdAmount">{{ service.linkedServices?.length ? 'Paga el cliente principal' : extraClients.length ? 'Total del viaje' : 'Paga el cliente' }}</label>
                                        <p-inputNumber [(ngModel)]="service.usdAmount" inputId="usdAmount" mode="currency" currency="USD" currencyDisplay="code" locale="es-AR" [min]="0" styleClass="w-full" inputStyleClass="w-full"></p-inputNumber>
                                    </div>
                                    <div class="flex flex-col gap-2" *ngIf="!isLinked">
                                        <label for="usdDriverAmount">{{ service.secondDriverId ? 'Cobra el primer chofer' : 'Cobra el chofer' }}</label>
                                        <p-inputNumber [(ngModel)]="service.usdDriverAmount" inputId="usdDriverAmount" mode="currency" [currency]="driverCur" [currencyDisplay]="driverCur === 'USD' ? 'code' : 'symbol'" locale="es-AR" [min]="0" styleClass="w-full" inputStyleClass="w-full"></p-inputNumber>
                                    </div>
                                </div>
                            </p-panel>

                            <p-panel header="Precios (Opcional - Sobrescribe defaults)" *ngIf="!isUsd">
                                <div class="flex flex-col gap-4">
                                    <div class="flex flex-col gap-2" *ngIf="isLinked">
                                        <label for="linkedPrice">{{ isShared ? 'Precio de todo el viaje (sin IVA)' : 'Monto que paga este cliente (sin IVA)' }}</label>
                                        <p-inputNumber [(ngModel)]="service.kmPriceOverride" inputId="linkedPrice" [disabled]="billedLocked || isShared" mode="currency" currency="ARS" locale="es-AR" styleClass="w-full" inputStyleClass="w-full"></p-inputNumber>
                                        <small *ngIf="isShared" class="text-muted-color">Este cliente paga el {{ share | number: '1.0-2' }}%. El precio se cambia en el servicio principal.</small>
                                    </div>
                                    <div *ngIf="billedLocked" class="flex items-start gap-2 p-3 rounded-lg border border-blue-200 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-800 text-sm text-blue-800 dark:text-blue-200">
                                        <i class="pi pi-lock mt-1"></i>
                                        <span>Este servicio está facturado (<b>{{ service.invoice?.invoiceNumber || 'factura vigente' }}</b>): no se pueden cambiar los importes, el cliente ni el tipo de facturación. Lo del chofer sí. Si hay que corregirlo, se anula la factura con una nota de crédito.</span>
                                    </div>
                                    <div class="grid grid-cols-12 gap-4" *ngIf="service.serviceType !== 'OTHER' && !isLinked">
                                        <div class="col-span-12 md:col-span-4 flex flex-col gap-2">
                                            <label>Precio KM</label>
                                            <p-inputNumber [(ngModel)]="service.kmPriceOverride" [disabled]="billedLocked" mode="currency" currency="ARS" locale="es-AR" styleClass="w-full" inputStyleClass="w-full"></p-inputNumber>
                                        </div>
                                        <div class="col-span-12 md:col-span-4 flex flex-col gap-2">
                                            <label>Precio KM Ex.</label>
                                            <p-inputNumber [(ngModel)]="service.extraKmPriceOverride" [disabled]="billedLocked" mode="currency" currency="ARS" locale="es-AR" styleClass="w-full" inputStyleClass="w-full"></p-inputNumber>
                                        </div>
                                        <div class="col-span-12 md:col-span-4 flex flex-col gap-2">
                                            <label>Precio Hora</label>
                                            <p-inputNumber [(ngModel)]="service.hourPriceOverride" [disabled]="billedLocked" mode="currency" currency="ARS" locale="es-AR" styleClass="w-full" inputStyleClass="w-full"></p-inputNumber>
                                        </div>
                                    </div>
                                    <div class="grid grid-cols-12 gap-4" *ngIf="service.serviceType !== 'OTHER' && !isLinked">
                                        <div class="col-span-12 md:col-span-6 flex flex-col gap-2">
                                            <label>Precio KM (Chofer)</label>
                                            <p-inputNumber [(ngModel)]="service.driverKmPriceOverride" mode="currency" currency="ARS" locale="es-AR" styleClass="w-full"></p-inputNumber>
                                        </div>
                                        <div class="col-span-12 md:col-span-6 flex flex-col gap-2">
                                            <label>Precio Hora (Chofer)</label>
                                            <p-inputNumber [(ngModel)]="service.driverHourPriceOverride" mode="currency" currency="ARS" locale="es-AR" styleClass="w-full"></p-inputNumber>
                                        </div>
                                    </div>
                                    <div class="flex items-center gap-2 pt-2" *ngIf="!isLinked">
                                        <p-checkbox [(ngModel)]="service.applyWaitingSurcharge" [disabled]="billedLocked" [binary]="true" inputId="applyWaitingSurcharge"></p-checkbox>
                                        <label for="applyWaitingSurcharge" class="cursor-pointer font-bold text-orange-600 dark:text-orange-400">¿Recargo 5+ Hs? (Vale doble)</label>
                                    </div>
                                    <div class="flex flex-col gap-2" *ngIf="!isLinked">
                                        <label>Descuento (%)</label>
                                        <p-inputNumber [(ngModel)]="service.discountPercentage" [disabled]="billedLocked" suffix="%" styleClass="w-full"></p-inputNumber>
                                    </div>
                                    <div *ngIf="clientVatChanged" class="flex flex-col gap-2 p-3 rounded-lg border border-orange-200 bg-orange-50 dark:bg-orange-900/20 dark:border-orange-800 text-sm text-orange-800 dark:text-orange-200">
                                        <span><i class="pi pi-exclamation-triangle mr-1"></i>Este servicio se guardó con <b>{{ service.isVatExempt ? 'IVA incluido sin discriminar' : 'IVA aparte' }}</b>, pero hoy el cliente figura como <b>{{ currentClientIvaLabel }}</b>. Se muestra como se guardó.</span>
                                        <p-button label="Aplicar la condición actual del cliente" icon="pi pi-refresh" size="small" [outlined]="true" severity="warn" (click)="applyClientVatCondition()" />
                                    </div>
                                    <div *ngIf="vatIncludedClient" class="flex items-start gap-2 pt-2 text-sm text-blue-700 dark:text-blue-300">
                                        <i class="pi pi-lock mt-1"></i>
                                        <span><b>IVA incluido sin discriminar.</b> El cliente es {{ firstClientIvaLabel }}: se le hace Factura B, al mismo precio, con el IVA incluido.</span>
                                    </div>
                                    <div *ngIf="legacyNoVat" class="flex items-start gap-2 pt-2 text-sm text-gray-600 dark:text-gray-300">
                                        <i class="pi pi-info-circle mt-1"></i>
                                        <span>Servicio exento de antes de octubre 2026: se cobró sin IVA y así queda.</span>
                                    </div>
                                    <div class="flex flex-col gap-2" *ngIf="!legacyNoVat">
                                        <label>% de IVA a aplicar</label>
                                        <div class="flex items-center flex-wrap gap-2">
                                            <button
                                                type="button"
                                                [disabled]="billedLocked"
                                                (click)="service.taxRatePercentage = 21"
                                                class="px-4 py-2 rounded-full text-sm font-semibold border transition-colors"
                                                [ngClass]="service.taxRatePercentage == 21
                                                    ? 'bg-blue-600 border-blue-600 text-white'
                                                    : 'bg-transparent border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:border-blue-400'">
                                                21%
                                            </button>
                                            <button
                                                type="button"
                                                [disabled]="billedLocked"
                                                (click)="service.taxRatePercentage = 10.5"
                                                class="px-4 py-2 rounded-full text-sm font-semibold border transition-colors"
                                                [ngClass]="service.taxRatePercentage == 10.5
                                                    ? 'bg-blue-600 border-blue-600 text-white'
                                                    : 'bg-transparent border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:border-blue-400'">
                                                10,5%
                                            </button>
                                            <div class="flex items-center gap-2 w-full sm:w-auto pt-2 sm:pt-0 sm:pl-2 sm:ml-1 border-t sm:border-t-0 sm:border-l border-gray-200 dark:border-gray-700">
                                                <span class="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">u otro:</span>
                                                <p-inputNumber [(ngModel)]="service.taxRatePercentage" inputId="taxRatePercentage" [disabled]="billedLocked" suffix="%" [minFractionDigits]="0" [maxFractionDigits]="2" styleClass="w-20 sm:w-24" placeholder="21"></p-inputNumber>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </p-panel>

                            <!-- Totales Cards -->
                            <div class="grid grid-cols-2 gap-4">
                                <!-- Card Cliente -->
                                <!-- Card Cliente -->
                                <div class="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-800 shadow-sm flex flex-col items-center justify-center">
                                    <span class="text-blue-600 dark:text-blue-400 text-sm font-semibold uppercase tracking-wider mb-1">Total Cliente</span>

                                    <div class="flex flex-col items-center w-full">
                                        <!-- Cost Breakdown (Hidden if simple) -->
                                        <div *ngIf="!isUsd && !isLinked" class="flex flex-col w-full text-[10px] text-gray-500 mb-2 border-b border-blue-100 dark:border-blue-800 pb-1">
                                             <div class="flex justify-between"><span>Base:</span><span>{{ ( (service.kmTraveled || 0) * (service.kmPriceOverride || 0) + (service.waitingHours || 0) * (service.hourPriceOverride || 0) ) | currency }}</span></div>
                                             <div *ngIf="service.extraKmTraveled" class="flex justify-between text-blue-500"><span>Extra Km:</span><span>+ {{ (service.extraKmTraveled * (service.extraKmPriceOverride || 0)) | currency }}</span></div>
                                             <div *ngIf="service.applyWaitingSurcharge && (service.waitingHours || 0) > 5" class="flex justify-between text-orange-500"><span>Recargo 5+ Hs:</span><span>+ {{ ( ((service.waitingHours || 0) - 5) * (service.hourPriceOverride || 0) * 1 ) | currency }}</span></div>
                                        </div>

                                        <!-- Net -->
                                        <span *ngIf="!isUsd && isShared" class="text-xs text-blue-600">Paga el {{ share | number: '1.0-2' }}% del viaje</span>
                                        <span *ngIf="!isUsd" class="text-sm text-gray-600 dark:text-gray-300">Neto Total: {{ calculateClientNet | currency:'ARS' }}</span>

                                        <!-- Tax -->
                                        <span *ngIf="calculateClientTax > 0 && !vatIncludedClient" class="text-xs text-blue-600 font-bold">+ IVA ({{ service.taxRatePercentage ?? 21 }}%): {{ calculateClientTax | currency:'ARS' }}</span>
                                        <span *ngIf="calculateClientTax > 0 && vatIncludedClient" class="text-xs text-blue-600 font-bold">IVA incluido, sin discriminar ({{ service.taxRatePercentage ?? 21 }}%)</span>

                                        <span class="text-2xl font-bold text-gray-800 dark:text-white mt-1">{{ calculateClientTotal | money: cur }}</span>
                                    </div>

                                    <span *ngIf="service.discountPercentage && !isUsd" class="text-xs text-green-600 mt-1">Desc. {{service.discountPercentage}}% aplicado</span>

                                    <span *ngIf="reimbursableTotals" class="text-xs text-blue-600 mt-1 text-center">+ Reembolsos: {{ reimbursableTotals }}</span>
                                </div>

                                <!-- Card Chofer -->
                                <div *ngIf="!isLinked" class="bg-green-50 dark:bg-green-900/20 p-4 rounded-xl border border-green-100 dark:border-green-800 shadow-sm flex flex-col items-center justify-center">
                                    <span class="text-green-600 dark:text-green-400 text-sm font-semibold uppercase tracking-wider mb-1">{{ service.secondDriverId ? 'Total Choferes' : 'Total Chofer' }}</span>
                                    <span class="text-2xl font-bold text-gray-800 dark:text-white">{{ calculateDriverTotal + secondDriverTotal | money: driverCur }}</span>
                                    <span *ngIf="service.secondDriverId" class="text-xs text-gray-600 dark:text-gray-300 mt-1 text-center">{{ driverName(service.driverIds?.[0]) }}: {{ calculateDriverTotal | money: driverCur }}<br />{{ driverName(service.secondDriverId) }}: {{ secondDriverTotal | money: driverCur }}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Sección de Gastos -->
                    <p-divider align="left"><b>Gastos Extra</b></p-divider>
                    <div class="flex flex-col gap-2">
                         <div *ngFor="let expense of service.expenses; let i = index" class="p-3 bg-gray-50 dark:bg-surface-800 rounded-lg border border-gray-200 dark:border-gray-700 mb-2">
                            <div class="grid grid-cols-12 gap-2 items-end">
                                <div class="col-span-12 md:col-span-3 flex flex-col gap-2">
                                    <label *ngIf="i===0">Tipo</label>
                                    <p-select [options]="expenseTypes" [(ngModel)]="expense.type" appendTo="body" styleClass="w-full" [filter]="true" filterBy="label" optionLabel="label" optionValue="value"></p-select>
                                </div>
                                <div class="col-span-12 md:col-span-3 flex flex-col gap-2">
                                    <label *ngIf="i===0">Monto</label>
                                    <p-inputNumber [(ngModel)]="expense.amount" mode="currency" currency="ARS" locale="es-AR" styleClass="w-full"></p-inputNumber>
                                </div>
                                <div class="col-span-12 md:col-span-5 flex flex-col gap-2">
                                    <label *ngIf="i===0">Descripción</label>
                                    <input type="text" pInputText [(ngModel)]="expense.description" class="w-full" />
                                </div>
                                <div class="col-span-12 md:col-span-1 flex justify-center pb-1">
                                    <p-button icon="pi pi-trash" severity="danger" [text]="true" (click)="removeExpense(i)"></p-button>
                                </div>
                            </div>

                            <!-- Driver Charge Logic -->
                            <div class="flex flex-wrap items-center gap-4 mt-3">
                                <div class="flex items-center gap-2">
                                   <p-checkbox [(ngModel)]="expense.isDriverExpense" [binary]="true" [inputId]="'isDriverExp'+i"></p-checkbox>
                                   <label [for]="'isDriverExp'+i" class="cursor-pointer text-sm">Abonado por el chofer (Reembolsable)</label>
                                </div>

                                <div *ngIf="expense.isDriverExpense" class="flex items-center gap-2 animate-fadein">
                                    <label class="text-sm">Chofer:</label>
                                    <p-select [options]="driversList" [(ngModel)]="expense.driverId" optionLabel="name" optionValue="id" placeholder="Seleccionar..." appendTo="body" styleClass="w-48"></p-select>
                                </div>
                            </div>
                         </div>
                         <div class="mt-2">
                             <p-button label="Agregar Gasto" icon="pi pi-plus" [text]="true" (click)="addExpense()"></p-button>
                         </div>
                     <!-- Sección de Gastos Reembolsables (A facturar al Cliente) -->
                     <p-divider align="left"><b>Gastos a Reembolsar (Facturación Cliente)</b></p-divider>
                     <div class="flex flex-col gap-2">
                          <div *ngFor="let reimbursable of service.clientReimbursables; let j = index" class="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800 mb-2">
                             <div class="grid grid-cols-12 gap-2 items-end">
                                 <div class="col-span-12 md:col-span-4 flex flex-col gap-2">
                                     <label *ngIf="j===0">Descripción / Concepto</label>
                                     <input type="text" pInputText [(ngModel)]="reimbursable.description" class="w-full" placeholder="Ej. Peaje adicional, Carga extra..." />
                                 </div>
                                 <div class="col-span-12 md:col-span-4 flex flex-col gap-2">
                                     <label *ngIf="j===0">Monto</label>
                                     <div class="flex items-center gap-2">
                                         <!-- La moneda se elige en los servicios en USD (o si el gasto ya estaba en USD) -->
                                         <p-selectButton *ngIf="isUsd || reimbursable.currency === 'USD'" [options]="reimbursableCurrencies" [(ngModel)]="reimbursable.currency" (onChange)="reimbursable.amount = null" [allowEmpty]="false" optionLabel="label" optionValue="value" size="small" class="shrink-0"></p-selectButton>
                                         <p-inputNumber [(ngModel)]="reimbursable.amount" [inputId]="'reimbursableAmount' + j" mode="currency" [currency]="reimbursable.currency === 'USD' ? 'USD' : 'ARS'" [currencyDisplay]="reimbursable.currency === 'USD' ? 'code' : 'symbol'" locale="es-AR" class="flex-1 min-w-0" styleClass="w-full" inputStyleClass="w-full"></p-inputNumber>
                                     </div>
                                 </div>
                                 <div class="col-span-12 md:col-span-3 flex flex-col gap-2">
                                     <label *ngIf="j===0">Evidencias (Opcional)</label>
                                     <div class="flex flex-col gap-2">
                                         <input type="file" multiple accept="image/*,.pdf" (change)="onReimbursableUpload($event, j)" class="text-sm w-full block border border-gray-200 dark:border-gray-700 rounded-md p-2 bg-white dark:bg-gray-800" />
                                         <div class="flex flex-wrap gap-2 mt-1" *ngIf="reimbursable.photoUrls && reimbursable.photoUrls.length > 0">
                                             <div *ngFor="let url of reimbursable.photoUrls; let fIndex = index" class="relative group">
                                                 <a href="javascript:void(0)" (click)="openEvidence(url)" pTooltip="Ver Archivo" class="p-button p-button-sm p-button-secondary p-button-outlined"><i class="pi pi-file mr-1"></i> Evidencia {{fIndex + 1}}</a>
                                                 <button pButton pRipple icon="pi pi-times" class="p-button-rounded p-button-danger p-button-text p-button-sm absolute -top-2 -right-2 w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity bg-white dark:bg-gray-800 shadow-sm" (click)="removePhoto(j, fIndex)" pTooltip="Quitar"></button>
                                             </div>
                                         </div>
                                     </div>
                                 </div>
                                 <div class="col-span-12 md:col-span-1 flex justify-center pb-1">
                                     <p-button icon="pi pi-trash" severity="danger" [text]="true" (click)="removeReimbursable(j)"></p-button>
                                 </div>
                             </div>
                          </div>
                           <div class="mt-2">
                              <p-button label="Agregar Reembolso" icon="pi pi-plus" [text]="true" severity="info" (click)="addReimbursable()"></p-button>
                          </div>
                     </div>

                     <!-- Pendientes (checklist del servicio) -->
                     <p-divider align="left"><b>Pendientes</b></p-divider>
                     <div class="flex flex-col gap-2">
                          <div *ngFor="let task of service.tasks; let k = index" class="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800 mb-2">
                             <div class="flex items-start gap-2">
                                 <p-checkbox [(ngModel)]="task.done" [binary]="true" styleClass="mt-2"></p-checkbox>
                                 <div class="flex-1 flex flex-col gap-2">
                                     <input type="text" pInputText [(ngModel)]="task.description" class="w-full" [ngClass]="{'line-through text-gray-400 dark:text-gray-500': task.done}" placeholder="Ej. Preguntar desde qué hotel sale" />
                                     <div class="flex items-center flex-wrap gap-x-4 gap-y-2 text-sm" *ngIf="!task.done">
                                         <div class="flex items-center gap-2">
                                             <p-checkbox [(ngModel)]="task.notifyReminder" [binary]="true" [inputId]="'notifyTask'+k"></p-checkbox>
                                             <label [for]="'notifyTask'+k" class="cursor-pointer text-gray-600 dark:text-gray-300">Avisar día antes / mismo día</label>
                                         </div>
                                         <p-datepicker [(ngModel)]="task.customReminderAt" [showTime]="true" hourFormat="24" placeholder="+ Recordatorio puntual" appendTo="body" styleClass="w-full sm:w-44" [showIcon]="true" [showButtonBar]="true"></p-datepicker>
                                     </div>
                                 </div>
                                 <p-button icon="pi pi-trash" severity="danger" [text]="true" (click)="removeTask(k)"></p-button>
                             </div>
                          </div>
                          <div class="mt-2">
                              <p-button label="Agregar Pendiente" icon="pi pi-plus" [text]="true" severity="warn" (click)="addTask()"></p-button>
                          </div>
                     </div>
                     </div>
                </ng-template>

                <ng-template pTemplate="footer">
                        <div *ngIf="!service.id" class="flex flex-col gap-2 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700">
                             <!-- <div class="flex items-center gap-4">
                                 <div class="flex items-center gap-2">
                                     <p-checkbox [(ngModel)]="createReturnTrip" [binary]="true" inputId="returnTrip"></p-checkbox>
                                     <label for="returnTrip" class="cursor-pointer font-medium select-none text-gray-700 dark:text-gray-200" pTooltip="Se creará autom&aacute;ticamente un servicio de vuelta con origen y destino invertidos." tooltipPosition="top">
                                         Crear Vuelta <i class="pi pi-info-circle text-xs text-blue-500 ml-1"></i>
                                     </label>
                                 </div>
                                 <div *ngIf="createReturnTrip" class="flex flex-wrap gap-2 items-center animate-fadein">
                                     <p-datepicker [(ngModel)]="returnStartDate" [showTime]="true" hourFormat="24" placeholder="Inicio" appendTo="body" styleClass="w-32" [style]="{'width':'100%'}" inputStyleClass="w-full" [showIcon]="false"></p-datepicker>
                                     <span class="text-gray-400">-</span>
                                     <p-datepicker [(ngModel)]="returnEndDate" [showTime]="true" hourFormat="24" placeholder="Fin" appendTo="body" styleClass="w-32" [style]="{'width':'100%'}" inputStyleClass="w-full" [showIcon]="false"></p-datepicker>
                                 </div>
                             </div> -->

                             <div *ngIf="!createReturnTrip" class="flex flex-col gap-2 mt-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                                 <div class="flex items-center gap-2">
                                     <p-checkbox [(ngModel)]="createRecurringTrip" [binary]="true" inputId="recurringTrip"></p-checkbox>
                                     <label for="recurringTrip" class="cursor-pointer font-medium select-none text-gray-700 dark:text-gray-200" pTooltip="Permite agendar múltiples copias exactas de este viaje eligiendo varios días." tooltipPosition="top">
                                         Programación Masiva (Días Múltiples) <i class="pi pi-clone text-xs text-blue-500 ml-1"></i>
                                     </label>
                                 </div>
                                 <div *ngIf="createRecurringTrip" class="flex flex-col gap-2 animate-fadein">
                                     <label class="text-sm text-gray-600">Agregá los días extras (podés repetir el mismo día para crear múltiples servicios):</label>
                                     <div class="flex gap-2 items-end">
                                         <p-datepicker [(ngModel)]="recurringDateToAdd" [inline]="false" appendTo="body" styleClass="flex-1" inputStyleClass="w-full" placeholder="Seleccionar fecha..." dateFormat="dd/mm/yy"></p-datepicker>
                                         <p-button icon="pi pi-plus" label="Agregar" severity="secondary" [outlined]="true" size="small" (click)="addRecurringDate()" [disabled]="!recurringDateToAdd"></p-button>
                                     </div>
                                     <div *ngIf="recurringDates.length > 0" class="flex flex-wrap gap-2 mt-1">
                                         <p-tag *ngFor="let d of recurringDates; let i = index" [value]="(d | date:'dd/MM/yyyy')!" severity="info" [rounded]="true" styleClass="cursor-pointer" (click)="removeRecurringDate(i)">
                                             <i class="pi pi-times text-xs ml-1"></i>
                                         </p-tag>
                                     </div>
                                     <small *ngIf="recurringDates.length > 0" class="text-gray-500">{{recurringDates.length}} día(s) extra → {{recurringDates.length + 1}} servicios en total. Click en una fecha para quitarla.</small>
                                 </div>
                             </div>
                        </div>

                        <div class="flex justify-between items-center gap-2 mt-2">
                             <div *ngIf="service.id" class="flex flex-wrap gap-2">
                                 <p-button label="Generar Encuesta" icon="pi pi-star" severity="help" [text]="true" (click)="generateSurveyFromSelection([service])"></p-button>
                                 <p-button *ngIf="authService.hasPermission('viewServiceHistory')" label="Historial" icon="pi pi-history" severity="secondary" [text]="true" (click)="openServiceHistory(service)"></p-button>
                             </div>
                             <span *ngIf="!service.id"></span>
                             <div class="flex gap-2">
                                 <p-button label="Cancelar" icon="pi pi-times" [text]="true" (click)="hideDialog()" />
                                 <p-button label="Guardar" icon="pi pi-check" [text]="true" (click)="saveService()" />
                             </div>
                        </div>
                </ng-template>
            </p-dialog>

            <p-dialog [(visible)]="configDialog" [style]="{ width: '800px', 'max-width': '95vw' }" header="Configuración de Tarifas" [modal]="true" styleClass="p-fluid">
                <ng-template pTemplate="content">
                    <div class="flex justify-between items-center mb-4">
                         <p-button label="Nueva Tarifa" icon="pi pi-plus" (click)="openNewConfig()"></p-button>
                         <p-button label="Ajuste Masivo" icon="pi pi-percentage" severity="warn" (click)="openIncreaseDialog()"></p-button>
                    </div>
                    <p-table [value]="configs" [tableStyle]="{ 'min-width': '50rem' }" [rowHover]="true" styleClass="p-datatable-sm">
                        <ng-template pTemplate="header">
                            <tr>
                                <th>Nombre</th>
                                <th>Favorita</th>
                                <th>C. KM</th>
                                <th>C. KM EX</th>
                                <th>C. Hora</th>
                                <th>CH. KM</th>
                                <th>CH. Hora</th>
                                <th>Acciones</th>
                            </tr>
                        </ng-template>
                        <ng-template pTemplate="body" let-c>
                            <tr>
                                <td>{{ c.name }}</td>
                                <td>
                                    <i class="pi" [ngClass]="{'text-yellow-500 pi-star-fill': c.isFavorite, 'text-gray-400 pi-star': !c.isFavorite}"></i>
                                </td>
                                <td>{{ c.kmPrice | currency:'ARS' }}</td>
                                <td>{{ c.extraKmPrice | currency:'ARS' }}</td>
                                <td>{{ c.hourPrice | currency:'ARS' }}</td>
                                <td>{{ c.driverKmPrice | currency:'ARS' }}</td>
                                <td>{{ c.driverHourPrice | currency:'ARS' }}</td>
                                <td>
                                    <div class="flex gap-2">
                                        <p-button icon="pi pi-pencil" [rounded]="true" [text]="true" (click)="editConfig(c)" />
                                        <p-button icon="pi pi-trash" severity="danger" [rounded]="true" [text]="true" (click)="deleteConfig(c)" />
                                    </div>
                                </td>
                            </tr>
                        </ng-template>
                    </p-table>
                </ng-template>
            </p-dialog>

            <!-- Single Config Editor Dialog -->
            <p-dialog [(visible)]="configEditDialog" [style]="{ width: '600px' }" [header]="config.id ? 'Editar Tarifa' : 'Nueva Tarifa'" [modal]="true" styleClass="p-fluid">
                <ng-template pTemplate="content">
                    <div class="flex flex-col gap-4 mt-2">
                        <div class="flex flex-col gap-2">
                            <label>Nombre de Tarifa</label>
                            <input pInputText [(ngModel)]="config.name" />
                        </div>
                        <div class="flex items-center gap-2">
                            <p-checkbox [(ngModel)]="config.isFavorite" [binary]="true" inputId="fav"></p-checkbox>
                            <label for="fav">Marcar como Favorita Predeterminada</label>
                        </div>
                        <p-divider></p-divider>
                         <div class="flex flex-col gap-2">
                              <label class="font-bold">Precios Cliente</label>
                              <div class="grid grid-cols-12 gap-4">
                                 <div class="col-span-12 md:col-span-4 flex flex-col gap-2">
                                     <label>Por KM</label>
                                     <p-inputNumber [(ngModel)]="config.kmPrice" mode="currency" currency="ARS" locale="es-AR" styleClass="w-full" inputStyleClass="w-full"></p-inputNumber>
                                 </div>
                                 <div class="col-span-12 md:col-span-4 flex flex-col gap-2">
                                     <label>Por KM Ex.</label>
                                     <p-inputNumber [(ngModel)]="config.extraKmPrice" mode="currency" currency="ARS" locale="es-AR" styleClass="w-full" inputStyleClass="w-full"></p-inputNumber>
                                 </div>
                                 <div class="col-span-12 md:col-span-4 flex flex-col gap-2">
                                     <label>Por Hora</label>
                                     <p-inputNumber [(ngModel)]="config.hourPrice" mode="currency" currency="ARS" locale="es-AR" styleClass="w-full" inputStyleClass="w-full"></p-inputNumber>
                                 </div>
                              </div>
                         </div>
                        <p-divider></p-divider>
                         <div class="flex flex-col gap-2">
                              <label class="font-bold">Precios Chofer</label>
                              <div class="grid grid-cols-12 gap-4">
                                 <div class="col-span-12 md:col-span-6 flex flex-col gap-2">
                                     <label>Precio KM</label>
                                     <p-inputNumber [(ngModel)]="config.driverKmPrice" mode="currency" currency="ARS" locale="es-AR" styleClass="w-full" inputStyleClass="w-full"></p-inputNumber>
                                 </div>
                                 <div class="col-span-12 md:col-span-6 flex flex-col gap-2">
                                     <label>Precio Hora</label>
                                     <p-inputNumber [(ngModel)]="config.driverHourPrice" mode="currency" currency="ARS" locale="es-AR" styleClass="w-full" inputStyleClass="w-full"></p-inputNumber>
                                 </div>
                              </div>
                         </div>
                    </div>
                </ng-template>
                 <ng-template pTemplate="footer">
                    <p-button label="Cancelar" icon="pi pi-times" [text]="true" (click)="configEditDialog = false" />
                    <p-button label="Guardar" icon="pi pi-check" [text]="true" (click)="saveConfig()" />
                </ng-template>
            </p-dialog>

            <!-- Mass Adjustment Dialog -->
            <p-dialog [(visible)]="increaseDialog" [style]="{ width: '600px' }" header="Ajuste Masivo de Tarifas" [modal]="true" styleClass="p-fluid">
                <ng-template pTemplate="content">
                    <div class="flex flex-col gap-4 mt-2">
                        <!-- Type selector -->
                        <div class="flex justify-center gap-4 mb-2">
                             <div class="flex items-center gap-2 cursor-pointer p-4 border rounded-xl flex-1 transition-all duration-200" [ngClass]="{'border-green-500 bg-green-50 shadow-sm': increaseType === 'INCREASE', 'border-gray-200': increaseType !== 'INCREASE'}" (click)="increaseType = 'INCREASE'">
                                  <i class="pi pi-arrow-up text-green-500 text-xl"></i>
                                  <span class="font-bold text-green-700">Aumento</span>
                             </div>
                             <div class="flex items-center gap-2 cursor-pointer p-4 border rounded-xl flex-1 transition-all duration-200" [ngClass]="{'border-red-500 bg-red-50 shadow-sm': increaseType === 'DISCOUNT', 'border-gray-200': increaseType !== 'DISCOUNT'}" (click)="increaseType = 'DISCOUNT'">
                                  <i class="pi pi-arrow-down text-red-500 text-xl"></i>
                                  <span class="font-bold text-red-700">Descuento</span>
                             </div>
                        </div>

                        <div class="flex flex-col gap-2 bg-blue-50/50 p-4 border border-blue-100 rounded-lg">
                             <label class="font-bold text-blue-800"><i class="pi pi-user mr-2"></i>Porcentajes Clientes</label>
                             <div class="grid grid-cols-3 gap-4">
                                <div class="flex flex-col gap-1">
                                    <label class="text-xs font-semibold text-gray-600">KM (%)</label>
                                    <p-inputNumber [(ngModel)]="increaseRates.clientKmInc" suffix="%" styleClass="w-full" inputStyleClass="w-full"></p-inputNumber>
                                </div>
                                <div class="flex flex-col gap-1">
                                    <label class="text-xs font-semibold text-gray-600">KM Ext. (%)</label>
                                    <p-inputNumber [(ngModel)]="increaseRates.clientExtraKmInc" suffix="%" styleClass="w-full" inputStyleClass="w-full"></p-inputNumber>
                                </div>
                                <div class="flex flex-col gap-1">
                                    <label class="text-xs font-semibold text-gray-600">Hora (%)</label>
                                    <p-inputNumber [(ngModel)]="increaseRates.clientHourInc" suffix="%" styleClass="w-full" inputStyleClass="w-full"></p-inputNumber>
                                </div>
                             </div>
                        </div>
                        <div class="flex flex-col gap-2 bg-orange-50/50 p-4 border border-orange-100 rounded-lg">
                             <label class="font-bold text-orange-800"><i class="pi pi-car mr-2"></i>Porcentajes Choferes</label>
                             <div class="grid grid-cols-2 gap-4">
                                <div class="flex flex-col gap-1">
                                    <label class="text-xs font-semibold text-gray-600">Por KM (%)</label>
                                    <p-inputNumber [(ngModel)]="increaseRates.driverKmInc" suffix="%" [min]="0" styleClass="w-full"></p-inputNumber>
                                </div>
                                <div class="flex flex-col gap-1">
                                    <label class="text-xs font-semibold text-gray-600">Por Hora (%)</label>
                                    <p-inputNumber [(ngModel)]="increaseRates.driverHourInc" suffix="%" [min]="0" styleClass="w-full"></p-inputNumber>
                                </div>
                             </div>
                        </div>

                        <small class="text-gray-500 text-center mt-2 px-4">
                            <i class="pi pi-info-circle mr-1"></i>
                            Los cambios se aplicarán <span class="font-bold">a todas</span> las tarifas globales de forma permanente.
                        </small>
                    </div>
                </ng-template>
                 <ng-template pTemplate="footer">
                    <p-button label="Cancelar" icon="pi pi-times" [text]="true" (click)="increaseDialog = false" />
                    <p-button [label]="increaseType === 'INCREASE' ? 'Aplicar Aumento' : 'Aplicar Descuento'" icon="pi pi-check" [text]="true" (click)="applyMassIncrease()" [severity]="increaseType === 'INCREASE' ? 'warn' : 'danger'" />
                </ng-template>
            </p-dialog>
            <p-dialog [(visible)]="summaryDialog" [style]="{ width: '500px' }" header="Resumen de Servicios" [modal]="true" styleClass="p-fluid">
                <ng-template pTemplate="content">
                    <div class="flex flex-col gap-4">
                        <div class="flex flex-col gap-2 p-4 bg-gray-50 dark:bg-surface-800 rounded-lg">
                            <span class="text-sm text-gray-500">Servicios Seleccionados ({{selectedServices.length}})</span>

                            <!-- Lista Resumen -->
                            <div class="max-h-80 overflow-y-auto flex flex-col gap-2 mt-2">
                                <div *ngFor="let s of selectedServices" class="flex flex-col border-b pb-2 gap-1 px-1">
                                    <div class="flex justify-between items-start">
                                        <div class="flex flex-col">
                                            <span class="font-bold text-sm text-gray-800 dark:text-white">{{ s.startDate | date:'dd/MM HH:mm' }} - {{getServiceTypeLabel(s.serviceType)}}</span>
                                            <span class="text-xs text-gray-600 dark:text-gray-300">{{ s.origin }} <i class="pi pi-arrow-right text-[10px]"></i> {{ s.destination }}</span>
                                        </div>
                                        <div class="flex flex-col items-end">
                                            <!-- Fallback logic for price handling -->
                                             @if ((s.discountPercentage || 0) > 0) {
                                                 <div class="flex flex-col items-end">
                                                      <!-- Original Price -->
                                                      <span class="text-xs text-gray-400 line-through">{{ (getServiceNet(s) + getDiscountValue(s)) | currency:'ARS' }}</span>

                                                      <!-- Discount Row -->
                                                      <span class="text-xs text-green-600 font-semibold mb-1">
                                                          Descuento {{s.discountPercentage}}%: -{{ getDiscountValue(s) | currency:'ARS' }}
                                                      </span>

                                                      <!-- Net Price -->
                                                      <span class="font-bold text-gray-800 dark:text-white">{{ getServiceNet(s) | money: $any(s).currency }}</span>
                                                 </div>
                                             } @else {
                                                 <span class="font-bold text-gray-800 dark:text-white">{{ getServiceNet(s) | money: $any(s).currency }}</span>
                                             }
                                        </div>
                                    </div>
                                    <span *ngIf="s.details" class="text-xs text-gray-500 italic px-2 border-l-2 border-gray-300">{{ s.details }}</span>
                                </div>
                            </div>
                        </div>

                        <!-- Auto-calculated VAT based on service Billing Type -->
                        <div class="text-xs text-gray-500 mb-2">
                             * El IVA se calcula automáticamente según el tipo de facturación de cada servicio.
                        </div>

                        <!-- Add Notes Field -->
                        <div class="flex flex-col gap-2 mt-2">
                            <label class="font-bold text-sm">Comentarios / Observaciones (Opcional)</label>
                            <textarea pInputTextarea [(ngModel)]="reportNotes" rows="3" placeholder="Estos comentarios se imprimirán en el reporte PDF..." class="w-full"></textarea>
                        </div>

                        <p-divider></p-divider>

                        <div class="flex flex-col gap-2">
                             <div class="flex justify-between" *ngIf="summaryConfig.hasPesos">
                                 <span>Subtotal:</span>
                                 <span>{{ summaryConfig.subtotal | money }}</span>
                             </div>
                              <div class="flex justify-between text-blue-600" *ngIf="summaryConfig.tax > 0">
                                  <span>IVA:</span>
                                  <span>+ {{ summaryConfig.tax | money }}</span>
                              </div>
                             <div class="flex justify-between font-bold text-xl mt-2 p-2 bg-gray-100 dark:bg-surface-700 rounded" *ngIf="summaryConfig.hasPesos">
                                 <span>{{ summaryConfig.usd === null ? 'Total:' : 'Total en pesos:' }}</span>
                                 <span>{{ summaryConfig.total | money }}</span>
                             </div>
                             <div class="flex justify-between font-bold text-xl mt-2 p-2 bg-gray-100 dark:bg-surface-700 rounded" *ngIf="summaryConfig.usd !== null">
                                 <span>{{ summaryConfig.hasPesos ? 'Total en USD:' : 'Total:' }}</span>
                                 <span>{{ summaryConfig.usd | money: 'USD' }}</span>
                             </div>
                        </div>
                    </div>
                </ng-template>
                <ng-template pTemplate="footer">
                    <div class="flex gap-2">
                        <p-button label="Generar Reporte" icon="pi pi-file-pdf" severity="warn" (click)="generateReport()" [loading]="loading" />
                        <p-button label="Cerrar" icon="pi pi-times" [text]="true" (click)="summaryDialog = false" />
                    </div>
                </ng-template>
            </p-dialog>

            <!-- Dialogo de Edición de Comentarios Grupales -->
            <p-dialog [(visible)]="groupNotesDialogVisible" header="Editar Reporte" [modal]="true" [style]="{width: '500px'}">
                <div class="flex flex-col gap-4">
                    <div class="flex flex-col gap-2">
                        <label for="groupPurchaseOrder">OC del cliente <span class="text-muted-color font-normal">(opcional)</span></label>
                        <input pInputText id="groupPurchaseOrder" [(ngModel)]="editingGroupPurchaseOrder" maxlength="60" placeholder="Ej: 3196" class="w-full" />
                        <small class="text-muted-color">Sale en la fila de la factura como "… según … OC 3196" (el "OC" se agrega solo).</small>
                    </div>
                    <div class="flex flex-col gap-2">
                        <label for="groupNotes">Comentarios / Observaciones</label>
                        <textarea pTextarea [(ngModel)]="editingGroupNotes" rows="5" class="w-full" placeholder="Estos comentarios reemplazarán los actuales y se visualizarán en el PDF..."></textarea>
                    </div>
                </div>
                <ng-template pTemplate="footer">
                    <div class="flex gap-2 justify-end">
                        <p-button label="Cancelar" icon="pi pi-times" [text]="true" (click)="groupNotesDialogVisible = false" />
                        <p-button label="Guardar" icon="pi pi-check" severity="success" (click)="saveGroupNotes()" [loading]="savingGroupNotes" />
                    </div>
                </ng-template>
            </p-dialog>

            <!-- Historial de estados (de un servicio o de un reporte con sus servicios) -->
            <p-dialog [(visible)]="historyDialogVisible" [header]="historyTitle" [modal]="true" [style]="{ width: '700px', 'max-width': '95vw' }">
                <div *ngIf="historyLoading" class="p-4 text-center text-gray-500">Cargando...</div>
                <div *ngIf="!historyLoading && !historyTimeline && historyEntries.length === 0" class="p-4 text-center text-gray-500">
                    No hay cambios de estado registrados.
                </div>
                <!-- Historia completa de un servicio. Cada tipo de entrada tiene su ícono y
                     color; los cambios de estado se muestran como "antes → después" con las
                     mismas etiquetas de la lista, para distinguirlos de los cambios de datos. -->
                <div *ngIf="!historyLoading && historyTimeline" class="max-h-[60vh] overflow-y-auto pr-1">
                    <div *ngIf="historyTimeline.length === 0" class="p-4 text-center text-gray-500">No hay cambios registrados.</div>
                    <div *ngFor="let entry of historyTimeline; let last = last" class="flex gap-3">
                        <div class="flex flex-col items-center">
                            <span class="flex items-center justify-center w-8 h-8 rounded-full shrink-0" [ngClass]="timelineStyle(entry.kind).circle">
                                <i class="pi text-sm" [ngClass]="timelineStyle(entry.kind).icon"></i>
                            </span>
                            <span *ngIf="!last" class="w-px flex-1 bg-gray-200 dark:bg-gray-700 my-1"></span>
                        </div>
                        <div class="pb-4 flex-1 min-w-0">
                            <div class="flex flex-wrap items-baseline gap-x-2 text-sm">
                                <span class="font-semibold">{{ entry.title }}</span>
                                <span class="text-gray-500">{{ entry.at | date:'dd/MM/yyyy HH:mm' }} · {{ entry.user || 'Sistema' }}</span>
                            </div>
                            <div *ngIf="entry.status" class="flex flex-wrap items-center gap-2 mt-1">
                                <p-tag *ngIf="entry.status.from" [value]="getGroupStatusLabel(entry.status.from)" [severity]="getSeverity(entry.status.from)" styleClass="text-xs opacity-70" />
                                <i *ngIf="entry.status.from" class="pi pi-arrow-right text-xs text-gray-400"></i>
                                <p-tag [value]="getGroupStatusLabel(entry.status.to)" [severity]="getSeverity(entry.status.to)" styleClass="text-xs" />
                                <span class="text-xs text-gray-500">{{ entry.status.source }}</span>
                            </div>
                            <ul *ngIf="!entry.status && entry.details.length" class="list-none pl-0 mt-1 text-sm flex flex-col gap-0.5">
                                <li *ngFor="let line of entry.details">{{ line }}</li>
                            </ul>
                        </div>
                    </div>
                    <small class="text-gray-500">Los cambios hechos antes de octubre de 2026 al armar reportes o facturar pueden no figurar.</small>
                </div>
                <p-table *ngIf="!historyLoading && !historyTimeline && historyEntries.length > 0" [value]="historyEntries" styleClass="p-datatable-sm" [scrollable]="true" scrollHeight="400px">
                    <ng-template pTemplate="header">
                        <tr>
                            <th>Fecha</th>
                            <th *ngIf="historyShowsEntity">Qué</th>
                            <th>Cambio</th>
                            <th>Cómo</th>
                            <th>Usuario</th>
                        </tr>
                    </ng-template>
                    <ng-template pTemplate="body" let-h>
                        <tr>
                            <td class="whitespace-nowrap">{{ h.createdAt | date:'dd/MM/yyyy HH:mm' }}</td>
                            <td *ngIf="historyShowsEntity" class="whitespace-nowrap">{{ h.entity === 'GROUP' ? 'Reporte' : 'Servicio #' + h.entityId }}</td>
                            <td>
                                <span *ngIf="h.fromStatus">{{ getGroupStatusLabel(h.fromStatus) }} → </span>
                                <b>{{ getGroupStatusLabel(h.toStatus) }}</b>
                            </td>
                            <td>{{ historySourceLabels[h.source] || h.source }}</td>
                            <td>{{ h.user?.name || h.user?.email || 'Sistema' }}</td>
                        </tr>
                    </ng-template>
                </p-table>
            </p-dialog>

            <app-invoice-billing-dialog [(visible)]="billingDialogVisible" [presetClientId]="billingPresetClientId" (invoiced)="loadAllData()" />

            <p-dialog [(visible)]="surveyDialog" [style]="{ width: '500px', 'max-width': '95vw' }" header="Encuesta de Satisfacción" [modal]="true">
                <ng-template pTemplate="content">
                    <div class="flex flex-col gap-3 mt-2">
                        <p class="text-sm text-gray-600 dark:text-gray-300">Compartí este link con el cliente (WhatsApp, mail, etc.). Es único para este servicio y se puede responder una sola vez.</p>
                        <div class="flex items-center gap-2">
                            <input type="text" pInputText [value]="surveyLink" readonly class="w-full text-sm" />
                            <p-button icon="pi pi-copy" (click)="copySurveyLink()" pTooltip="Copiar link"></p-button>
                        </div>
                    </div>
                </ng-template>
                <ng-template pTemplate="footer">
                    <p-button label="Cerrar" [text]="true" (click)="surveyDialog = false"></p-button>
                </ng-template>
            </p-dialog>

            <p-dialog [(visible)]="editInvoiceDialog" [style]="{ width: '600px' }" header="Editar Factura" [modal]="true" styleClass="p-fluid">
                <ng-template pTemplate="content">
                    <div class="flex flex-col gap-4 mt-4">
                        <app-invoice-fields *ngIf="editInvoiceDialog" [form]="editingInvoice.form" [clientId]="editingInvoice.clientId" />

                        <div class="flex flex-col gap-2">
                            <label class="font-bold">Servicios a incluir en esta factura</label>
                            <p-table [value]="invoiceServices" [(selection)]="selectedInvoiceServices" dataKey="id" responsiveLayout="scroll" styleClass="p-datatable-sm">
                                <ng-template pTemplate="header">
                                    <tr>
                                        <th style="width: 3rem"><p-tableHeaderCheckbox></p-tableHeaderCheckbox></th>
                                        <th>Fecha</th>
                                        <th>Ruta</th>
                                        <th>Total</th>
                                    </tr>
                                </ng-template>
                                <ng-template pTemplate="body" let-s>
                                    <tr>
                                        <td><p-tableCheckbox [value]="s"></p-tableCheckbox></td>
                                        <td>{{ s.startDate | date:'dd/MM/yyyy' }}</td>
                                        <td>{{ s.route }}</td>
                                        <td>{{ s.totalAmount | currency:'ARS':'symbol-narrow':'1.0-0' }}</td>
                                    </tr>
                                </ng-template>
                            </p-table>
                            <small class="text-gray-500">Si desmarcás servicios, los marcados pasan a una factura nueva con estos datos y los demás quedan en la actual.</small>
                        </div>
                    </div>
                </ng-template>
                <ng-template pTemplate="footer">
                    <p-button label="Cancelar" icon="pi pi-times" [text]="true" (click)="hideEditInvoiceDialog()"></p-button>
                    <p-button label="Guardar" icon="pi pi-check" severity="success" (click)="saveInvoiceNumber()" [disabled]="!invoiceComplete(editingInvoice.form) || selectedInvoiceServices.length === 0"></p-button>
                </ng-template>
            </p-dialog>
        </div>

            <app-invoice-note-dialog [invoice]="noteInvoice" [arcaEnabled]="true" (closed)="noteInvoice = null" (emitted)="loadAllData()" />
    `,
    standalone: true,
    imports: [CommonModule, RouterModule, TableModule, ButtonModule, InputTextModule, IconFieldModule, InputIconModule, TagModule, DialogModule, FormsModule, SelectModule, MultiSelectModule, InputNumberModule, TextareaModule, DatePickerModule, ToastModule, PanelModule, DividerModule, CheckboxModule, TooltipModule, ToggleButtonModule, SelectButtonModule, ConfirmDialogModule, MoneyPipe, ServiceCalendar, InvoiceFields, InvoiceBillingDialog, InvoiceNoteDialog],

    providers: [MessageService, ConfirmationService, ServiceService, ClientService, DriverService, VehicleService, ConfigurationService]
})
export class ServiceList implements OnInit {
    isMobile: boolean = window.innerWidth < 768;
    mobileSearchTerm: string = '';

    @HostListener('window:resize')
    onResize() {
        this.isMobile = window.innerWidth < 768;
    }

    mobilePageSize = 20;

    get filteredMobileServices(): Service[] {
        if (!this.mobileSearchTerm.trim()) return this.services;
        const term = this.mobileSearchTerm.toLowerCase();
        return this.services.filter(s =>
            s.origin?.toLowerCase().includes(term) ||
            s.destination?.toLowerCase().includes(term) ||
            s.clientNames?.toLowerCase().includes(term) ||
            s.driverNames?.toLowerCase().includes(term) ||
            s.status?.toLowerCase().includes(term) ||
            s.serviceGroup?.code?.toLowerCase().includes(term) ||
            s.invoiceNumber?.toLowerCase().includes(term)
        );
    }

    get pagedMobileServices(): Service[] {
        return this.filteredMobileServices.slice(0, this.mobilePageSize);
    }

    services: Service[] = [];
    isStaticDataLoaded: boolean = false;
    currentLoadId: number = 0;
    service: any = this.getEmptyService();

    // Lists for dropdowns
    clientsList: Client[] = [];
    driversList: Driver[] = [];
    vehiclesList: Vehicle[] = [];

    clientFilterOptions: any[] = [];
    driverFilterOptions: any[] = [];

    loading: boolean = true;
    serviceDialog: boolean = false;
    @ViewChild('dt1') dt1?: Table;

    // Return Trip Features
    createReturnTrip: boolean = false;
    returnStartDate: Date | null = null;
    returnEndDate: Date | null = null;
    // Multiple Schedule Features
    createRecurringTrip: boolean = false;
    recurringDates: Date[] = [];
    recurringDateToAdd: Date | null = null;

    configDialog: boolean = false;
    configEditDialog: boolean = false;
    increaseDialog: boolean = false;
    increaseType: 'INCREASE' | 'DISCOUNT' = 'INCREASE';
    configs: SystemConfiguration[] = [];
    selectedConfig: SystemConfiguration | null = null;
    config: SystemConfiguration = { id: 0, name: '', isFavorite: false, kmPrice: 0, hourPrice: 0, extraKmPrice: 0, driverKmPrice: 0, driverHourPrice: 0 };
    increaseRates = { clientKmInc: 0, clientExtraKmInc: 0, clientHourInc: 0, driverKmInc: 0, driverHourInc: 0 };
    submitted: boolean = false;
    activeStatusFilter: string | undefined = undefined;
    editInvoiceDialog: boolean = false;
    editingInvoice: { id: number; clientId: number | null; form: InvoiceForm } = { id: 0, clientId: null, form: emptyInvoiceForm() };
    readonly invoiceComplete = isInvoiceFormComplete;
    readonly isArcaInvoice = isArcaInvoice;
    readonly hasInvoicePdf = hasInvoicePdf;

    noteInvoice: any = null;
    invoiceServices: any[] = [];
    selectedInvoiceServices: any[] = [];

    statuses = optionsOf(SERVICE_STATUS_LABELS);

    // Estados que un admin puede forzar a mano sobre un grupo entero. Espeja
    // GROUP_SELECTABLE_STATUSES del backend: GENERATED sólo existe a nivel grupo.
    groupStatuses = [
        { label: 'Generado', value: 'GENERATED' },
        { label: 'A Facturar', value: 'PENDING_INVOICE' },
        { label: 'Pendiente Pago', value: 'PAYMENT_PENDING' },
        { label: 'Pagado', value: 'PAID' },
        { label: 'Cancelado', value: 'CANCELLED' }
    ];

    billingTypes = [
        { label: 'Factura A/B', value: 'OFFICIAL_A' },
        { label: 'Monotributo', value: 'MONOTRIBUTO' },
        { label: 'Sin factura', value: 'INFORMAL' }
    ];

    expenseTypes = optionsOf(EXPENSE_TYPE_LABELS);

    serviceTypes = optionsOf(SERVICE_TYPE_LABELS);

    // Voucher: tipo de vehículo solicitado, independiente de la unidad real asignada
    vehicleTypes = ['Sedán', 'Ejecutiva Van', 'Van/Combi', 'SUV'];



    constructor(
        private serviceService: ServiceService,
        private clientService: ClientService,
        private driverService: DriverService,
        private vehicleService: VehicleService,
        private configService: ConfigurationService,
        private messageService: MessageService,
        private confirmationService: ConfirmationService,
        private route: ActivatedRoute,
        private invoiceService: InvoiceService, // Injected
        private voucherService: VoucherService,
        private surveyService: SurveyService,
        private primeng: PrimeNG,
        public authService: AuthService,
        private fileService: FileService,
        private agendaService: AgendaService,
        private filterService: FilterService
    ) {}

    // Agenda (talleres, choferes no disponibles, eventos): se muestra en el
    // calendario y avisa en el formulario, sin impedir guardar.
    agendaEntries: AgendaEntry[] = [];
    availabilityWarnings: AvailabilityWarning[] = [];
    /** Servicios de hoy en adelante que chocan con otro: id → con cuáles. */
    clashes: Record<number, ScheduleConflictItem[]> = {};

    serviceClashes(): AvailabilityWarning[] {
        return this.availabilityWarnings.filter((w) => w.type === 'service');
    }

    agendaWarnings(): AvailabilityWarning[] {
        return this.availabilityWarnings.filter((w) => w.type !== 'service');
    }

    loadClashes() {
        this.agendaService
            .conflicts()
            .then((c) => (this.clashes = c))
            .catch(() => {});
    }

    clashesOf(id: number | undefined | null): ScheduleConflictItem[] {
        return id ? (this.clashes[id] ?? []) : [];
    }

    clashText(id: number | undefined | null): string {
        const time = (d: string) => new Date(d).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });
        return this.clashesOf(id).map((c) => `Choca con el #${c.id} (${c.who}, ${time(c.startDate)} a ${time(c.endDate)})`).join(' · ');
    }
    private availabilityTimer: any = null;
    private availabilityRequest = 0;

    loadAgenda() {
        this.agendaService.list().then((entries) => (this.agendaEntries = entries)).catch(() => {});
    }

    refreshAvailability() {
        clearTimeout(this.availabilityTimer);
        this.availabilityTimer = setTimeout(async () => {
            const request = ++this.availabilityRequest;
            const start = this.service?.startDate ? new Date(this.service.startDate) : null;
            const driverIds: number[] = [...(this.service?.driverIds ?? []), ...(this.service?.secondDriverId ? [this.service.secondDriverId] : [])];
            const vehicleIds: number[] = this.service?.vehicleIds ?? [];
            if (!start || Number.isNaN(start.getTime()) || (!driverIds.length && !vehicleIds.length)) {
                this.availabilityWarnings = [];
                return;
            }
            try {
                const end = this.service.endDate ? new Date(this.service.endDate) : null;
                const warnings = await this.agendaService.availability(start, end, driverIds, vehicleIds, this.service?.id ?? null);
                if (request === this.availabilityRequest) this.availabilityWarnings = warnings;
            } catch {
                // Es sólo un aviso: si falla, el formulario sigue igual.
            }
        }, 300);
    }

    warningWhen(w: AvailabilityWarning): string {
        const day = (d: Date) => d.toLocaleDateString('es-AR', { weekday: 'short', day: '2-digit', month: '2-digit' });
        const time = (d: Date) => d.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });
        const start = new Date(w.startDate);
        const end = new Date(w.endDate);
        if (w.type === 'document') return `venció el ${day(start)}`;
        const sameDay = start.toDateString() === end.toDateString();
        if (w.allDay) return sameDay ? day(start) : `del ${day(start)} al ${day(end)}`;
        return sameDay ? `${day(start)} de ${time(start)} a ${time(end)}` : `del ${day(start)} ${time(start)} al ${day(end)} ${time(end)}`;
    }



    // Voucher: standalone, no persistence — just generates a PDF on the fly and
    // triggers a browser download. No status/schema coupling beyond the
    // optional vehicleTypeRequested field on Service.
    async generateVoucher() {
        if (!this.selectedServices.length) return;

        const firstService = this.selectedServices[0];
        const firstClientId = (firstService.clientIds && firstService.clientIds.length > 0)
            ? firstService.clientIds[0]
            : ((firstService as any).clients?.[0]?.id ?? null);

        if (!firstClientId) {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Los servicios deben tener cliente asignado' });
            return;
        }

        const mixed = this.selectedServices.some(s => {
            const cId = (s.clientIds && s.clientIds.length > 0) ? s.clientIds[0] : ((s as any).clients?.[0]?.id);
            return cId !== firstClientId;
        });
        if (mixed) {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Seleccioná servicios de un mismo cliente para generar el voucher' });
            return;
        }

        try {
            this.loading = true;
            const blob = await this.voucherService.generateVoucher(this.selectedServices.map(s => s.id as number));
            const url = URL.createObjectURL(blob as Blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'voucher.pdf';
            a.click();
            URL.revokeObjectURL(url);
            this.messageService.add({ severity: 'success', summary: 'Voucher generado', detail: 'El voucher se descargó correctamente.' });
        } catch (error: any) {
            console.error('[Voucher] Error generando voucher:', error);
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Error generando el voucher' });
        } finally {
            this.loading = false;
        }
    }

    // Encuesta de satisfacción: manual, un link único por servicio, nunca automático.
    surveyDialog = false;
    surveyLink = '';

    async generateSurveyFromSelection(services?: Service[]) {
        const list = services && services.length ? services : this.selectedServices;
        if (!list.length) return;

        const firstClientId = (list[0].clientIds && list[0].clientIds.length > 0)
            ? list[0].clientIds[0]
            : ((list[0] as any).clients?.[0]?.id ?? null);

        if (!firstClientId) {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Los servicios deben tener cliente asignado' });
            return;
        }

        const mixed = list.some(s => {
            const cId = (s.clientIds && s.clientIds.length > 0) ? s.clientIds[0] : ((s as any).clients?.[0]?.id);
            return cId !== firstClientId;
        });
        if (mixed) {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Seleccioná servicios de un mismo cliente para generar la encuesta' });
            return;
        }

        try {
            const { token } = await this.surveyService.generateSurvey(list.map(s => s.id as number));
            this.surveyLink = `${window.location.origin}/encuesta/${token}`;
            this.surveyDialog = true;
        } catch (error: any) {
            console.error('[Survey] Error generando encuesta:', error);
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Error generando la encuesta' });
        }
    }

    async copySurveyLink() {
        try {
            await navigator.clipboard.writeText(this.surveyLink);
            this.messageService.add({ severity: 'success', summary: 'Copiado', detail: 'Link copiado al portapapeles', life: 2000 });
        } catch {
            this.messageService.add({ severity: 'warn', summary: 'No se pudo copiar', detail: 'Copiá el link manualmente' });
        }
    }

    ngOnInit() {
        // Spanish Localization for PrimeNG
        this.primeng.setTranslation({
            startsWith: 'Comienza con',
            contains: 'Contiene',
            notContains: 'No contiene',
            endsWith: 'Termina con',
            equals: 'Igual a',
            notEquals: 'No igual a',
            noFilter: 'Sin filtro',
            lt: 'Menor que',
            lte: 'Menor o igual a',
            gt: 'Mayor que',
            gte: 'Mayor o igual a',
            is: 'Es',
            isNot: 'No es',
            before: 'Antes',
            after: 'Después',
            dateIs: 'Fecha es',
            dateIsNot: 'Fecha no es',
            dateBefore: 'Fecha antes',
            dateAfter: 'Fecha después',
            clear: 'Limpiar',
            apply: 'Aplicar',
            matchAll: 'Coincidir todo',
            matchAny: 'Coincidir cualquiera',
            addRule: 'Agregar regla',
            removeRule: 'Eliminar regla',
            accept: 'Aceptar',
            reject: 'Cancelar',
            choose: 'Elegir',
            upload: 'Subir',
            cancel: 'Cancelar',
            dayNames: ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"],
            dayNamesShort: ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"],
            dayNamesMin: ["Do","Lu","Ma","Mi","Ju","Vi","Sa"],
            monthNames: ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],
            monthNamesShort: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],
            dateFormat: 'dd/mm/yy',
            today: 'Hoy',
            weekHeader: 'Sem'
        });

        this.filterService.register('rangoFechas', inDateRange);

        this.route.paramMap.subscribe(params => {
            const statusParam = params.get('status');
            this.handleStatusChange(statusParam);
        });

        this.loadAgenda();

        // Deep Link Handling
        this.route.queryParams.subscribe(params => {
            if (params['id']) {
                const id = Number(params['id']);
                // Wait for data load if needed, but since we call loadAllData() anyway:
                // We'll check if services are loaded.
                if (this.services.length > 0) {
                     this.findAndOpenService(id);
                } else {
                     // If data not loaded yet, we can rely on loadAllData calling a hook or just
                     // re-checking after load.
                     // Simple approach: After loadAllData finishes, checking for pending deep link.
                }
            }
        });
    }

    // In handleStatusChange
    handleStatusChange(status: string | null) {
        console.log(`[ServiceList] Status change detected: ${status}`);
        if (status === 'calendar') {
            this.isCalendarView = true;
            this.activeStatusFilter = undefined;
        } else {
            this.isCalendarView = false;
            const statusMap: any = {
                'created': 'CREATED',
                'pending': 'PENDING',
                'pending_details': 'PENDING_DETAILS',
                'pending_invoice': 'PENDING_INVOICE',
                'payment_pending': 'PAYMENT_PENDING',
                'paid': 'PAID',
                'cancelled': 'CANCELLED',
                'all': undefined
            };
            this.activeStatusFilter = statusMap[status || 'all'];
        }

        this.selectedServices = []; // Clear selection
        this.mobilePageSize = 20;

        this.loadAllData();
    }

    getHeaderTitle() {
        const titles: any = {
            'CREATED': 'Servicios Creados',
            'PENDING': 'Recién Creados / Pendientes',
            'PENDING_DETAILS': 'Pendiente de Envio de Detalles',
            'PENDING_INVOICE': 'Pendiente de Facturar',
            'PAYMENT_PENDING': 'Pendiente de Pago',
            'PAID': 'Servicios Pagados',
            'CANCELLED': 'Servicios Cancelados'
        };
        return titles[this.activeStatusFilter || ''] || 'Todos los Servicios';
    }

    async loadAllData() {
        this.currentLoadId++;
        const loadId = this.currentLoadId;
        console.log(`[ServiceList] Starting loadAllData (Load ID: ${loadId})`);

        this.loading = true;
        try {
            const filters: any = {};
            if (this.activeStatusFilter) {
                filters.status = this.activeStatusFilter;
            }
            const since = this.periodStart();
            if (since) {
                filters.startDate = since.toISOString();
            }

            const promises: any[] = [
                this.serviceService.getServices(filters)
            ];

            // Only fetch static data once
            if (!this.isStaticDataLoaded) {
                console.log(`[ServiceList] Fetching static data for the first time...`);
                promises.push(this.clientService.getClients());
                promises.push(this.driverService.getDrivers());
                promises.push(this.vehicleService.getVehicles());
                promises.push(firstValueFrom(this.configService.getConfigs()));
            }

            const results = await Promise.all(promises);

            // Race condition check: Only proceed if this is still the latest request
            if (loadId !== this.currentLoadId) {
                console.warn(`[ServiceList] Load ID ${loadId} outpaced by ${this.currentLoadId}. Ignoring results.`);
                return;
            }

            const services = results[0];
            if (!this.isStaticDataLoaded) {
                // Populate static lists from results
                const rawClients = results[1] || [];
                const rawDrivers = results[2] || [];
                const rawVehicles = results[3] || [];
                this.configs = results[4] || [];

                // Deduplicate lists by ID just in case
                this.clientsList = [...new Map(rawClients.map((item: any) => [item.id, item])).values()] as Client[];
                this.driversList = [...new Map(rawDrivers.map((item: any) => [item.id, item])).values()] as Driver[];
                this.vehiclesList = [...new Map(rawVehicles.map((item: any) => [item.id, item])).values()] as Vehicle[];

                this.isStaticDataLoaded = true;

                // Initialize filters based on loaded data (de-duplicated by name for the UI filters)
                const uniqueClientNames = [...new Set(this.clientsList.map(c => c.name))].sort();
                this.clientFilterOptions = uniqueClientNames.map(name => ({ name: name, value: name }));

                const uniqueDriverNames = [...new Set(this.driversList.map(d => d.name))].sort();
                this.driverFilterOptions = uniqueDriverNames.map(name => ({ name: name, value: name }));
                console.log(`[ServiceList] Static data loaded successfully.`);
            }

            this.services = services.map((s: any) => ({
                ...s,
                discountPercentage: s.discount_percentage,
                kmTraveled: s.km_traveled,
                waitingHours: s.waiting_hours,
                extraKmTraveled: s.extra_km_traveled,
                applyWaitingSurcharge: s.apply_waiting_surcharge,
                billingType: s.billing_type,
                isVatExempt: s.is_vat_exempt,
                startDate: new Date(s.startDate),
                endDate: s.endDate ? new Date(s.endDate) : null,
                clientNames: s.clients ? s.clients.map((c: any) => c.name).join(', ') : '',
                driverNames: s.drivers ? s.drivers.map((d: any) => d.name).join(', ') : '',
                route: `${s.origin} -> ${s.destination}`,
                linkedNames: (s.linkedServices ?? []).filter((l: any) => l.status !== 'CANCELLED').flatMap((l: any) => l.clients.map((c: any) => c.name)).join(', '),
                payers: 1 + (s.linkedServices ?? []).filter((l: any) => l.status !== 'CANCELLED').length,
                invoiceNumber: s.invoice?.invoiceNumber || '',
                invoiceId: s.invoiceId,
                invoice: s.invoice ?? null
            }));

            // En el calendario el viaje aparece una sola vez, con todos los clientes.
            this.calendarServices = this.services
                .filter((s: any) => !s.linkedToId)
                .map((s: any) => (s.linkedNames ? { ...s, clientNames: `${s.clientNames}, ${s.linkedNames}` } : s));

            console.log(`[ServiceList] Services loaded: ${this.services.length} services.`);
            this.loadClashes();

        } catch (error) {
            console.error('[ServiceList] Error loading data:', error);
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Error cargando datos de la tabla' });
        } finally {
            this.loading = false;

             // Check for deep link
             const id = this.route.snapshot.queryParamMap.get('id');
             if (id) {
                 // Si el servicio es más viejo que el período cargado, se trae todo
                 // una vez para poder abrirlo.
                 if (!this.services.some(s => s.id === Number(id)) && this.periodStart() && loadId === this.currentLoadId) {
                     this.selectedPeriod = 0;
                     this.loadAllData();
                     return;
                 }
                 this.findAndOpenService(Number(id));
             }
        }
    }

    // --- Período cargado ---
    // "Todos", "Pagados" y "Cancelados" crecen sin límite, así que por defecto
    // traen sólo los últimos meses. Las vistas de trabajo (pendientes, a
    // facturar, etc.) siempre traen todo: son pocos y no se puede perder ninguno.
    periodOptions = [
        { label: 'Últimos 3 meses', value: 3 },
        { label: 'Últimos 6 meses', value: 6 },
        { label: 'Último año', value: 12 },
        { label: 'Todo', value: 0 }
    ];
    selectedPeriod = 3;

    usesPeriod(): boolean {
        return !this.activeStatusFilter || this.activeStatusFilter === 'PAID' || this.activeStatusFilter === 'CANCELLED';
    }

    periodStart(): Date | null {
        if (!this.usesPeriod() || !this.selectedPeriod || this.isCalendarView) return null;
        const d = new Date();
        d.setMonth(d.getMonth() - this.selectedPeriod);
        d.setHours(0, 0, 0, 0);
        return d;
    }

    // --- Moneda, segundo chofer y otros clientes ---
    calendarServices: Service[] = [];
    currencyOptions = [{ label: 'Pesos', value: 'ARS' }, { label: 'Dólares (USD)', value: 'USD' }];
    driverCurrencyOptions = [{ label: 'Dólares', value: false }, { label: 'Pesos', value: true }];
    reimbursableCurrencies = [{ label: '$', value: 'ARS' }, { label: 'USD', value: 'USD' }];
    shareModes = [{ label: 'Porcentaje', value: 'PERCENT' }, { label: 'Monto', value: 'AMOUNT' }];
    /** Clientes que se agregan al viaje al guardar. Los que ya están son `service.linkedServices`. */
    extraClients: { clientId: number | null; mode: 'PERCENT' | 'AMOUNT'; value: number | null; billingType: string | null }[] = [];
    trackIndex = (i: number) => i;

    /** Son casos raros: los campos aparecen recién con el botón chico. */
    showSecondDriver = false;

    addExtraClient() {
        // El nuevo arranca igual que el anterior: si se reparte por monto, siguen por monto.
        this.extraClients.push({ clientId: null, mode: this.extraClients.at(-1)?.mode ?? 'PERCENT', value: null, billingType: null });
    }

    /** Reparte por igual lo que hoy paga el principal entre él y los que se agregan. */
    splitEvenly() {
        const available = this.tripNet ? (this.netBeforeExtras / this.tripNet) * 100 : this.share;
        const each = Math.floor((available / (this.extraClients.length + 1)) * 100) / 100;
        for (const c of this.extraClients) Object.assign(c, { mode: 'PERCENT', value: each });
    }

    get isUsd(): boolean { return this.service?.currency === 'USD'; }
    get cur(): 'ARS' | 'USD' { return this.isUsd ? 'USD' : 'ARS'; }
    /** En qué moneda cobra el chofer: en un servicio en USD se le puede pagar en pesos. */
    get driverCur(): 'ARS' | 'USD' { return this.isUsd && !this.service.driverInPesos ? 'USD' : 'ARS'; }
    get driverSettled(): boolean { return !!(this.service?.settlementId || this.service?.secondSettlementId); }
    /** Es la parte que paga otro cliente del viaje de otro servicio. */
    get isLinked(): boolean { return !!this.service?.linkedToId; }
    /** Qué porcentaje del viaje paga este cliente (100 = todo). */
    get share(): number { return Number(this.service?.client_share_percentage ?? 100); }
    get isShared(): boolean { return this.share < 100; }

    /** Por qué no se puede cambiar la moneda (el backend tampoco lo deja). */
    get currencyLock(): string | null {
        const s = this.service;
        if (!s?.id) return null;
        const where = s.invoiceId ? 'una factura' : s.serviceGroupId ? 'un reporte' : s.settlementId || s.secondSettlementId ? 'una liquidación'
            : s.linkedToId || s.linkedServices?.length ? 'un viaje con varios clientes' : null;
        return where ? `La moneda no se puede cambiar: ya está en ${where}.` : null;
    }

    onCurrencyChange() {
        // Un monto en pesos no sirve en dólares, ni al revés.
        this.service.secondDriverAmount = null;
        this.service.driverInPesos = false;
        for (const c of this.extraClients) c.value = null;
        if (this.isUsd) this.service.billingType = 'INFORMAL';
    }

    get secondDriverOptions(): Driver[] { return this.optionsWithout('driver', this.driversList, this.service?.driverIds) as Driver[]; }
    /** Sin los que ya están en el viaje ni los elegidos en las otras filas. */
    extraClientOptions(row: number): Client[] {
        const taken = [
            ...(this.service?.clientIds ?? []),
            ...(this.service?.linkedServices ?? []).filter((l: any) => l.status !== 'CANCELLED').flatMap((l: any) => l.clients.map((c: any) => c.id)),
            ...this.extraClients.filter((c, i) => i !== row && c.clientId).map((c) => c.clientId)
        ];
        return this.optionsWithout('client' + row, this.clientsList, taken) as Client[];
    }

    /** La misma lista mientras no cambie nada: si no, el desplegable se redibuja todo el tiempo. */
    private optionCache: Record<string, { source: unknown; key: string; list: unknown[] }> = {};
    private optionsWithout<T extends { id?: number }>(name: string, source: T[], excluded: number[] = []): T[] {
        const key = (excluded ?? []).join();
        const cached = this.optionCache[name];
        if (cached && cached.source === source && cached.key === key) return cached.list as T[];
        const list = source.filter((x) => !(excluded ?? []).includes(x.id as number));
        this.optionCache[name] = { source, key, list };
        return list;
    }

    driverName(id: number | null | undefined): string {
        return this.driversList.find((d) => d.id === id)?.name ?? 'Sin chofer';
    }

    linkedNames(s: any): string { return (s?.clients ?? []).map((c: any) => c.name).join(', '); }
    linkedTotal(s: any): number { return clientTotal(s); }

    get secondDriverTotal(): number {
        if (!this.service?.secondDriverId || this.isLinked) return 0;
        return this.service.secondDriverAmount ?? this.calculateDriverTotal;
    }

    /** Cuánto pagaría cada uno con lo cargado (sin IVA). El backend hace la cuenta definitiva. */
    get extraClientsSplit(): { name: string; amount: number }[] {
        const name = (id: number | null | undefined, other: string) => this.clientsList.find((c) => c.id === id)?.name ?? other;
        return [
            { name: name(this.service?.clientIds?.[0], 'Cliente principal'), amount: this.netBeforeExtras - this.extrasTotal },
            ...(this.service?.linkedServices ?? []).map((l: any) => ({ name: this.linkedNames(l), amount: Number(this.isUsd ? l.usd_amount : l.net_amount) })),
            ...this.extraClients.map((c, i) => ({ name: name(c.clientId, `Otro cliente ${i + 1}`), amount: this.extraAmount(c) }))
        ];
    }

    /** El viaje entero sin IVA. En dólares el principal guarda sólo su parte: el total es la suma. */
    get tripNet(): number {
        if (!this.isUsd) return this.wholeClientNet;
        return (this.service?.linkedServices ?? []).reduce((sum: number, l: any) => sum + Number(l.usd_amount), this.netBeforeExtras);
    }

    private extraAmount(c: { mode: 'PERCENT' | 'AMOUNT'; value: number | null }): number {
        return c.mode === 'PERCENT' ? Math.round(this.tripNet * (c.value ?? 0)) / 100 : (c.value ?? 0);
    }
    private get extrasTotal(): number { return this.extraClients.reduce((sum, c) => sum + this.extraAmount(c), 0); }

    /** Lo que falta o está mal en lo nuevo del formulario, con el campo a corregir. */
    private extrasError(): { field: string; text: string } | null {
        const s = this.service;
        if (s.secondDriverId && !s.driverIds?.length) return { field: 'driverIds', text: 'Falta el chofer principal.' };
        if (s.secondDriverId && s.driverIds.includes(s.secondDriverId)) return { field: 'secondDriverId', text: 'El segundo chofer tiene que ser otra persona.' };
        if (this.isLinked) return null;
        for (const [i, c] of this.extraClients.entries()) {
            if (!c.clientId) return { field: 'extraClientId' + i, text: 'Falta elegir uno de los otros clientes. Si no va, quitalo.' };
            if (s.clientIds?.includes(c.clientId)) return { field: 'extraClientId' + i, text: 'Uno de los otros clientes es el mismo que el principal.' };
            if (!c.value) return { field: 'extraClientValue' + i, text: `Falta cuánto paga ${this.clientsList.find((x) => x.id === c.clientId)?.name}.` };
        }
        const percent = this.extraClients.reduce((sum, c) => sum + (c.mode === 'PERCENT' ? (c.value ?? 0) : 0), 0);
        if (percent && Math.round((this.share - percent) * 100) <= 0) return { field: 'extraClientValue0', text: `Los porcentajes suman ${percent}%: al cliente principal le tiene que quedar una parte (hoy paga el ${this.share}%).` };
        if (this.extraClients.length && this.tripNet > 0 && Math.round((this.netBeforeExtras - this.extrasTotal) * 100) <= 0) {
            return { field: 'extraClientValue0', text: 'Los otros clientes pagan todo el viaje o más: al cliente principal le tiene que quedar una parte. Revisá el total o los montos.' };
        }
        return null;
    }

    openLinked(id: number) {
        const found = this.services.find((s) => s.id === id);
        if (found) this.editService(found);
        else this.messageService.add({ severity: 'info', summary: `Servicio #${id}`, detail: 'No está en esta vista. Buscalo en Todos los servicios, con el período completo.' });
    }

    findAndOpenService(id: number) {
        const found = this.services.find(s => s.id === id);
        if (found) {
            this.editService(found);
        }
    }

    /**
     * Orden de la tabla. Desagrupada, ordena normal. Agrupada, los servicios de
     * cada reporte tienen que quedar juntos (si no, se parte el grupo): se ordena
     * por la columna y los grupos quedan en el orden de su primer servicio. Así,
     * ordenar por Inicio pone arriba el reporte con el servicio más nuevo (o más viejo).
     * Sin columna elegida, agrupada sigue ordenando por código de reporte.
     */
    sortServices(event: { data?: any[]; field?: string; order?: number; multiSortMeta?: { field: string; order: number }[] }) {
        const data = event.data;
        if (!data) return;
        const meta = event.multiSortMeta?.length ? event.multiSortMeta[event.multiSortMeta.length - 1] : { field: event.field, order: event.order };
        const field = meta.field;
        const order = meta.order || 1;
        if (!field) return;

        const groupOf = (s: any) => s.serviceGroup?.code || '';
        const valueOf = (s: any) => field.split('.').reduce((v: any, k: string) => v?.[k], s);
        const compare = (a: any, b: any) => {
            const va = valueOf(a), vb = valueOf(b);
            if (va == null || va === '') return vb == null || vb === '' ? 0 : 1; // vacíos al final
            if (vb == null || vb === '') return -1;
            const r = typeof va === 'string' && typeof vb === 'string' ? va.localeCompare(vb, 'es', { numeric: true }) : va < vb ? -1 : va > vb ? 1 : 0;
            return order * r;
        };

        if (!this.isGroupedView) {
            data.sort(compare);
            return;
        }
        if (field === 'serviceGroup.code') {
            // Orden por defecto de la vista agrupada; los sin reporte, al final.
            data.sort((a, b) => {
                const ga = groupOf(a), gb = groupOf(b);
                if (ga === gb) return b.startDate - a.startDate;
                if (!ga) return 1;
                if (!gb) return -1;
                return order * ga.localeCompare(gb, 'es', { numeric: true });
            });
            return;
        }
        data.sort(compare);
        const rank = new Map<string, number>();
        data.forEach(s => { if (!rank.has(groupOf(s))) rank.set(groupOf(s), rank.size); });
        const position = new Map(data.map((s, i) => [s, i]));
        data.sort((a, b) => rank.get(groupOf(a))! - rank.get(groupOf(b))! || position.get(a)! - position.get(b)!);
    }

    /**
     * Si el filtro de fecha pide días más viejos que el período cargado
     * (por defecto, los últimos 3 meses), amplía el período para que aparezcan.
     */
    onTableFilter() {
        const raw: any = this.dt1?.filters?.['startDate'];
        const from: Date | null = (Array.isArray(raw) ? raw[0]?.value : raw?.value)?.[0] ?? null;
        const since = this.periodStart();
        if (!from || !since || from >= since) return;
        const covers = (months: number) => { const d = new Date(); d.setMonth(d.getMonth() - months); d.setHours(0, 0, 0, 0); return d <= from; };
        const option = this.periodOptions.find(o => o.value && covers(o.value)) ?? this.periodOptions.find(o => !o.value)!;
        this.selectedPeriod = option.value;
        this.messageService.add({ severity: 'info', summary: 'Período ampliado', detail: `Se cargan: ${option.label.toLowerCase()}, para incluir esas fechas.` });
        this.loadAllData();
    }

    clear(table: any) {
        table.clear();
        this.selectedServices = [];
    }

    hasActiveTableFilters(): boolean {
        const dt = this.dt1;
        if (!dt || !dt.filters) return false;
        for (const key of Object.keys(dt.filters)) {
            if (key === 'global') continue;
            const filter = dt.filters[key];
            if (Array.isArray(filter)) {
                if (filter.some((f: any) => f.value !== null && f.value !== undefined && f.value !== '')) return true;
            } else if (filter && (filter as any).value !== null && (filter as any).value !== undefined && (filter as any).value !== '') {
                return true;
            }
        }
        return false;
    }

    onStartDateSelect(date: Date) {
        if (!this.service.id) {
            const endDate = new Date(date.getTime());
            endDate.setHours(endDate.getHours() + 3);
            this.service.endDate = endDate;
        }
    }

    addRecurringDate() {
        if (this.recurringDateToAdd) {
            this.recurringDates.push(new Date(this.recurringDateToAdd));
            this.recurringDateToAdd = null;
        }
    }

    removeRecurringDate(index: number) {
        this.recurringDates.splice(index, 1);
    }

    openNew() {
        this.service = this.getEmptyService();
        this.extraClients = [];
        this.showSecondDriver = false;
        this.submitted = false;

        this.createReturnTrip = false;
        this.recurringDateToAdd = null;
        this.returnStartDate = null;
        this.returnEndDate = null;
        this.createRecurringTrip = false;
        this.recurringDates = [];

        this.selectedConfig = this.configs?.find(c => c.isFavorite) || this.configs?.[0] || null;
        if (this.selectedConfig) {
             this.applyConfig(this.selectedConfig);
        }
        this.availabilityWarnings = [];
        this.serviceDialog = true;
    }

    openNewWithDate(date: Date) {
        this.openNew();

        // Start date at 08:00 of the selected day
        const startDate = new Date(date);
        startDate.setHours(8, 0, 0, 0);

        // End date at 09:00 of the selected day
        const endDate = new Date(startDate);
        endDate.setHours(9, 0, 0, 0);

        this.service.startDate = startDate;
        this.service.endDate = endDate;
    }

    applyConfig(c: SystemConfiguration) {
        this.service.kmPriceOverride = c.kmPrice;
        this.service.hourPriceOverride = c.hourPrice;
        this.service.extraKmPriceOverride = c.extraKmPrice;
        this.service.driverKmPriceOverride = c.driverKmPrice;
        this.service.driverHourPriceOverride = c.driverHourPrice;
    }

    onConfigSelected(event: any) {
         if (event.value) {
             this.applyConfig(event.value);
         }
    }

    openConfig() {
        this.loadConfigs();
        this.configDialog = true;
    }

    loadConfigs() {
        this.configService.getConfigs().subscribe({
             next: data => this.configs = data,
             error: () => this.messageService.add({severity:'error', summary:'Error', detail:'Error cargando configuración'})
        });
    }

    openNewConfig() {
        this.config = { name: 'Nueva Tarifa', isFavorite: false, kmPrice: 0, hourPrice: 0, extraKmPrice: 0, driverKmPrice: 0, driverHourPrice: 0 } as SystemConfiguration;
        this.configEditDialog = true;
    }

    editConfig(c: SystemConfiguration) {
        this.config = { ...c };
        this.configEditDialog = true;
    }

    saveConfig() {
        if (this.config.id) {
             this.configService.updateConfig(this.config.id, this.config).subscribe({
                 next: () => {
                     this.messageService.add({severity:'success', summary:'Actualizado', detail:'Tarifa actualizada'});
                     this.configEditDialog = false;
                     this.loadConfigs();
                 },
                 error: () => this.messageService.add({severity:'error', summary:'Error', detail:'Error guardando tarifa'})
             });
        } else {
             this.configService.createConfig(this.config).subscribe({
                 next: () => {
                     this.messageService.add({severity:'success', summary:'Creado', detail:'Tarifa creada'});
                     this.configEditDialog = false;
                     this.loadConfigs();
                 },
                 error: () => this.messageService.add({severity:'error', summary:'Error', detail:'Error creando tarifa'})
             });
        }
    }

    deleteConfig(c: SystemConfiguration) {
        if (!c.id) return;
        this.configService.deleteConfig(c.id).subscribe({
            next: () => {
                this.messageService.add({severity:'success', summary:'Eliminado', detail:'Tarifa eliminada'});
                this.loadConfigs();
            },
            error: () => this.messageService.add({severity:'error', summary:'Error', detail:'Error eliminando tarifa'})
        });
    }

    openIncreaseDialog() {
         this.increaseRates = { clientKmInc: 0, clientExtraKmInc: 0, clientHourInc: 0, driverKmInc: 0, driverHourInc: 0 };
         this.increaseType = 'INCREASE';
         this.increaseDialog = true;
    }

    applyMassIncrease() {
         const multiplier = this.increaseType === 'DISCOUNT' ? -1 : 1;
         const requestPayload = {
              clientKmInc: (this.increaseRates.clientKmInc || 0) * multiplier,
              clientExtraKmInc: (this.increaseRates.clientExtraKmInc || 0) * multiplier,
              clientHourInc: (this.increaseRates.clientHourInc || 0) * multiplier,
              driverKmInc: (this.increaseRates.driverKmInc || 0) * multiplier,
              driverHourInc: (this.increaseRates.driverHourInc || 0) * multiplier
         };

         this.configService.increaseRates(requestPayload).subscribe({
             next: (updatedConfigs) => {
                  this.configs = updatedConfigs;
                  this.messageService.add({severity:'success', summary:'Tarifas Ajustadas', detail: `Se aplicó el ${this.increaseType === 'DISCOUNT' ? 'descuento' : 'aumento'} correctamente`});
                  this.increaseDialog = false;
             },
             error: () => this.messageService.add({severity:'error', summary:'Error', detail:'Error aplicando ajustes'})
         });
    }

    getEmptyService() {
        return {
            startDate: new Date(),
            endDate: null,
            serviceType: 'SERVICE',
            origin: '',
            destination: '',
            status: 'CREATED',
            billingType: 'INFORMAL',
            isVatExempt: false,
            taxRatePercentage: 10.5, // los servicios nuevos arrancan con IVA reducido; se puede cambiar a 21
            kmTraveled: 0,
            waitingHours: 0,
            extraKmTraveled: 0,
            applyWaitingSurcharge: false,
            clientIds: [],
            driverIds: [],
            vehicleIds: [],
            expenses: [],
            clientReimbursables: [],
            tasks: [],
            currency: 'ARS',
            usdAmount: null,
            usdDriverAmount: null,
            driverInPesos: false,
            secondDriverId: null,
            secondDriverAmount: null
        };
    }

    editService(service: any) {
        this.selectedConfig = null;
        this.extraClients = [];
        this.showSecondDriver = false;
        // Lo guardado es la suma de los dos choferes; se edita lo de cada uno.
        const usd = service.currency === 'USD';
        const secondAmount = Number(service.second_driver_amount ?? 0);
        const mainAmount = Math.round((Number((usd && !service.driver_in_pesos ? service.usd_driver_amount : service.driver_amount) ?? 0) - secondAmount) * 100) / 100;
        this.service = {
            ...service,
            startDate: new Date(service.startDate),
            endDate: service.endDate ? new Date(service.endDate) : null,
            serviceType: service.serviceType || 'SERVICE',
            isVatExempt: service.isVatExempt ?? false,
            taxRatePercentage: service.taxRatePercentage ?? 21,
            kmTraveled: service.km_traveled,
            waitingHours: service.waiting_hours,
            extraKmTraveled: service.extra_km_traveled,
            applyWaitingSurcharge: service.apply_waiting_surcharge,
            billingType: service.billing_type,

            kmPriceOverride: service.km_price_snapshot,
            hourPriceOverride: service.hour_price_snapshot,
            extraKmPriceOverride: service.extra_km_price_snapshot,
            driverKmPriceOverride: service.driver_km_price_snapshot,
            driverHourPriceOverride: service.driver_hour_price_snapshot,

            discountPercentage: service.discount_percentage,
            clientIds: service.clients ? service.clients.map((c: any) => c.id) : [],
            driverIds: service.drivers ? service.drivers.map((d: any) => d.id).filter((id: number) => id !== service.secondDriverId) : [],
            currency: service.currency ?? 'ARS',
            usdAmount: usd ? Number(service.usd_amount ?? 0) : null,
            usdDriverAmount: usd ? mainAmount : null,
            driverInPesos: usd && !!service.driver_in_pesos,
            secondDriverId: service.secondDriverId ?? null,
            secondDriverAmount: service.secondDriverId && secondAmount !== mainAmount ? secondAmount : null,
            vehicleIds: service.vehicles ? service.vehicles.map((v: any) => v.id) : [],
            expenses: service.expenses || [],
            clientReimbursables: service.clientReimbursables || [],
            tasks: (service.tasks || []).map((t: any) => ({
                ...t,
                customReminderAt: t.customReminderAt ? new Date(t.customReminderAt) : null
            }))
        };
        this.savedVatInputs = { clientId: this.service.clientIds?.[0], billingType: this.service.billingType, startDate: new Date(this.service.startDate).getTime() };
        this.availabilityWarnings = [];
        this.refreshAvailability();
        this.serviceDialog = true;
    }

    hideDialog() {
        this.serviceDialog = false;
        this.submitted = false;
        this.selectedConfig = null;
    }

    isValidForCreation(service: any): boolean {
        // Minimum requirements to exist (Status: CREATED)
        return !!(service.clientIds && service.clientIds.length > 0 &&
                  service.startDate &&
                  service.endDate &&
                  service.origin &&
                  service.destination);
    }

    isDataComplete(service: any): boolean {
        // Requirements for PENDING (Ready for execution)

        // 1. Check Clients (Form or Row)
        const hasClient = (service.clientIds && service.clientIds.length > 0) || (service.clients && service.clients.length > 0);

        // 2. Check Dates & Locations
        const hasBasic = service.startDate && service.endDate && service.origin && service.destination;

        if (!hasClient || !hasBasic) return false;

        // 3. Check KM
        // En USD el precio es cerrado y la parte de otro cliente no lleva km: no hacen falta.
        let hasKm = true;
        if (service.serviceType !== 'OTHER' && service.currency !== 'USD' && !service.linkedToId) {
            hasKm = service.kmTraveled !== undefined && service.kmTraveled !== null && Number(service.kmTraveled) > 0;
        }

        // 4. Check Driver & Vehicle (Form uses Ids, Row uses relations)
        const hasDriver = (service.driverIds && service.driverIds.length > 0) || (service.drivers && service.drivers.length > 0);
        const hasVehicle = (service.vehicleIds && service.vehicleIds.length > 0) || (service.vehicles && service.vehicles.length > 0);

        // 5. Check Total
        let total = 0;
        if (service === this.service) {
            // Form Context
            total = this.calculateClientTotal;
        } else {
            // Row Context
            total = clientTotal(service);
        }

        // El chofer y el auto de esa parte están en el servicio principal.
        if (service.linkedToId) return total > 0;

        return hasKm && hasDriver && hasVehicle && total > 0;

        /*
           Modificación solicitud usuario:
           Si el servicio es 'OTHER', permitimos avanzar sin chofer/auto.
           Sólo requerimos Cliente, Fechas y Total > 0.
        */
        if (service.serviceType === 'OTHER') {
             return hasClient && hasBasic && total > 0;
        }

        return hasKm && hasDriver && hasVehicle && total > 0;
    }

    async saveService() {
        this.submitted = true;

        // 0. Strict Validation for Non-New/Non-Created Statuses
        // User Requirement: "En los demas casos cliente, chofer, autos, fechas y total tienen que estar si o si"
        // Exception: 'OTHER' type doesn't need driver/vehicle
        if (this.service.id && this.service.status !== 'CREATED') {
            const hasClient = this.service.clientIds && this.service.clientIds.length > 0;
            const hasDates = this.service.startDate && this.service.endDate;
            const hasTotal = this.calculateClientTotal > 0;

            let hasResources = true;
            if (this.service.serviceType !== 'OTHER' && !this.isLinked) {
                const hasDriver = this.service.driverIds && this.service.driverIds.length > 0;
                const hasVehicle = this.service.vehicleIds && this.service.vehicleIds.length > 0;
                hasResources = hasDriver && hasVehicle;
            }

            if (!hasClient || !hasResources || !hasDates || !hasTotal) {
                 this.messageService.add({
                    severity: 'error',
                    summary: 'Datos Incompletos',
                    detail: 'Para guardar un servicio en curso/finalizado, debe tener Cliente, Fechas y Total validos. (Chofer/Vehículo requeridos salvo para tipo Otro)'
                 });
                 return;
            }
        }

        // 1. Validate Minimum Requirements (Creation)
        if (!this.isValidForCreation(this.service)) {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Faltan datos obligatorios para crear el servicio (Cliente, Fechas, Origen, Destino)' });
            return;
        }

        const extra = this.extrasError();
        if (extra) {
            this.messageService.add({ severity: 'error', summary: 'Revisá los datos', detail: extra.text });
            document.getElementById(extra.field)?.focus();
            return;
        }
        this.service.extraClients = this.isLinked ? [] : this.extraClients.map((c) => ({ ...c, billingType: c.billingType ?? this.service.billingType }));

        try {
            // 2. Determine Status (Auto-promote to PENDING if complete)
            // Logic: If New OR currently CREATED, we try to promote.
            // La parte de otro cliente no: pasa sola cuando pasa el servicio principal.
            if (!this.isLinked && (!this.service.id || this.service.status === 'CREATED')) {
                if (this.isDataComplete(this.service)) {
                     this.service.status = 'PENDING';
                } else {
                     this.service.status = 'CREATED';
                }
            }

            if (this.service.id) {
                await this.serviceService.updateService(this.service.id, this.service);
                this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Servicio actualizado', life: 3000 });
            } else {
                if (this.createRecurringTrip && this.recurringDates && this.recurringDates.length > 0) {
                     const startHours = this.service.startDate.getHours();
                     const startMins = this.service.startDate.getMinutes();
                     const startSecs = this.service.startDate.getSeconds();
                     const baseDuration = this.service.endDate ? (new Date(this.service.endDate).getTime() - this.service.startDate.getTime()) : 0;

                     const servicesToCreate = [this.service];

                     for (let d of this.recurringDates) {
                          const newStart = new Date(d);
                          newStart.setHours(startHours, startMins, startSecs, 0);

                          let newEnd = null;
                          if (this.service.endDate) {
                              newEnd = new Date(newStart.getTime() + baseDuration);
                          }

                          servicesToCreate.push({
                              ...this.service,
                              startDate: newStart,
                              endDate: newEnd
                          });
                     }

                     await this.serviceService.createBulkServices(servicesToCreate);
                     this.messageService.add({ severity: 'success', summary: 'Éxito', detail: `${servicesToCreate.length} servicios generados correctamente`, life: 3000 });
                } else if (this.createReturnTrip && this.returnStartDate && this.returnEndDate) {
                     const returnService = {
                         ...this.service,
                         startDate: this.returnStartDate,
                         endDate: this.returnEndDate,
                         origin: this.service.destination,
                         destination: this.service.origin,
                         expenses: [],
                         clientReimbursables: [],
                         tasks: []
                     };
                     await this.serviceService.createBulkServices([this.service, returnService]);
                     this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Servicio y viaje de vuelta creados', life: 3000 });
                } else {
                    await this.serviceService.createService(this.service);
                    this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Servicio creado', life: 3000 });
                }
            }
            this.serviceDialog = false;
            this.selectedConfig = null;
            this.selectedServices = []; // Clear selection
            this.loadAllData();
        } catch (error: any) {
            console.error(error);
            this.messageService.add({ severity: 'error', summary: 'Error', detail: error?.error?.error ?? 'No se pudo guardar el servicio' });
        }
    }

    deleteService(service: any) {
         if (!service.id) return;
         if (confirm('¿Eliminar servicio?')) {
             this.serviceService.deleteService(service.id).then(() => {
                 this.messageService.add({severity: 'success', summary: 'Eliminado', detail: 'Servicio eliminado'});
                 this.loadAllData();
             }).catch((error) => this.messageService.add({severity: 'error', summary: 'Error', detail: error?.error?.error ?? 'No se pudo eliminar el servicio', life: 8000}));
         }
    }

    addExpense() {
        if (!this.service.expenses) this.service.expenses = [];
        this.service.expenses.push({ type: 'OTHER', amount: 0, description: '' });
    }

    removeExpense(index: number) {
        this.service.expenses.splice(index, 1);
    }

    addReimbursable() {
        if (!this.service.clientReimbursables) this.service.clientReimbursables = [];
        this.service.clientReimbursables.push({ description: '', amount: null, currency: this.cur });
    }

    removeReimbursable(index: number) {
        this.service.clientReimbursables.splice(index, 1);
    }

    addTask() {
        if (!this.service.tasks) this.service.tasks = [];
        this.service.tasks.push({ description: '', done: false, notifyReminder: true });
    }

    removeTask(index: number) {
        this.service.tasks.splice(index, 1);
    }

    onReimbursableUpload(event: any, index: number) {
        const files = event.target.files;
        if (!files || files.length === 0) return;

        if (!this.service.clientReimbursables[index].photoUrls) {
            this.service.clientReimbursables[index].photoUrls = [];
        }

        const token = localStorage.getItem('token');

        Array.from(files).forEach((file: any) => {
            if (file.size > 5000000) {
                this.messageService.add({ severity: 'error', summary: 'Error', detail: `El archivo ${file.name} excede los 5MB permitidos.` });
                return;
            }

            const formData = new FormData();
            formData.append('file', file);

            fetch(`${environment.apiUrl}upload`, {
                method: 'POST',
                headers: {
                    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
                },
                body: formData
            })
            .then(async (response) => {
                let data: any;
                try {
                    data = await response.json();
                } catch (parseErr) {
                    console.error(`[Upload] Respuesta no-JSON para ${file.name}: HTTP ${response.status} ${response.statusText}`, parseErr);
                    throw new Error(`Respuesta inesperada del servidor (código ${response.status}) al subir ${file.name}. Puede ser un problema del proxy/servidor.`);
                }

                if (data.status === 'success') {
                    this.service.clientReimbursables[index].photoUrls.push(data.url);
                    this.messageService.add({ severity: 'success', summary: 'Éxito', detail: `Archivo ${file.name} subido correctamente.` });
                } else {
                    console.error(`[Upload] Backend rechazó ${file.name}: HTTP ${response.status}`, data);
                    throw new Error(data.message || `Error al subir ${file.name}.`);
                }
            })
            .catch(err => {
                console.error(`[Upload] Falló la subida de ${file.name}:`, err);
                const detail = err instanceof TypeError
                    ? `No se pudo conectar con el servidor para subir ${file.name}. Revisá tu conexión.`
                    : (err?.message || `Error al subir ${file.name}.`);
                this.messageService.add({ severity: 'error', summary: 'Error al subir archivo', detail });
            });
        });

        // Limpiar para permitir volver a subir el mismo si lo borra
        event.target.value = '';
    }

    removePhoto(reimbursableIndex: number, photoIndex: number) {
        if (this.service.clientReimbursables[reimbursableIndex].photoUrls) {
            this.service.clientReimbursables[reimbursableIndex].photoUrls.splice(photoIndex, 1);
        }
    }

    async openEvidence(url: string) {
        try {
            await this.fileService.open('uploads', this.fileService.fileName(url));
        } catch (err) {
            console.error(err);
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo abrir el archivo.' });
        }
    }

    getSeverity(status: string): any {
        switch (status) {
            case 'CREATED': return 'secondary';
            case 'PENDING': return 'warn';
            case 'PENDING_DETAILS': return 'info';
            case 'PENDING_INVOICE': return 'help';
            case 'GENERATED': return 'help'; // estados de reporte, para el historial
            case 'INVOICED': return 'primary';
            case 'PAYMENT_PENDING': return 'primary';
            case 'PAID': return 'success';
            case 'CANCELLED': return 'danger';
            default: return 'contrast';
        }
    }

    getNextStatus(service: any): string | null { return this.refinedNextStatus(service); }
    _legacyNextStatus(service: any): string | null {
        if (service.status === 'PAID' || service.status === 'CANCELLED') return null;

        const current = service.status;
        const client = service.clients && service.clients.length > 0 ? service.clients[0] : {};
        const sendDetails = client.send_details !== false;
        const sendInvoices = client.send_invoices !== false;

        // Flow: PENDING -> [PENDING_DETAILS] -> [INVOICED] -> PAYMENT_PENDING -> PAID

        if (current === 'PENDING') {
            if (sendDetails) return 'PENDING_DETAILS';
            if (sendInvoices) return 'INVOICED';
            return 'PAYMENT_PENDING';
        }

        if (current === 'PENDING_DETAILS') {
            if (sendInvoices) return 'INVOICED';
            return 'PAYMENT_PENDING';
        }

        if (current === 'INVOICED') {
            return 'PAYMENT_PENDING';
        }

        if (current === 'PAYMENT_PENDING') {
            return 'PAID';
        }

        return null;
    }

    async advanceStatus(service: any) {
        const next = this.getNextStatus(service);
        if (!next) return;

        // Prevent moving from CREATED to PENDING if data incomplete
        if (service.status === 'CREATED' && next === 'PENDING') {
            if (!this.isDataComplete(service)) {
                this.messageService.add({ severity: 'warn', summary: 'Incompleto', detail: 'Faltan datos (Chofer, Vehículo, Total > 0) para pasar a Pendiente.' });
                return;
            }
        }

        // Optimistic UI update or simple reload
        // Let's call update
        try {
            await this.serviceService.updateService(service.id, { status: next });
            this.messageService.add({ severity: 'success', summary: 'Actualizado', detail: `Estado cambiado a ${this.getMmStatusLabel(next)}` });
            this.loadAllData();
        } catch (error: any) {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: error?.error?.error ?? 'No se pudo actualizar el estado' });
        }
    }

    getMmStatusLabel(status: string) {
        const found = this.statuses.find(s => s.value === status);
        return found ? found.label : status;
    }

    getServiceTypeLabel(type: string) {
        const found = this.serviceTypes.find(t => t.value === type);
        return found ? found.label : type;
    }

    /** Lo que paga este cliente sin IVA, ya con su parte si el viaje se reparte. */
    get calculateClientNet(): number {
        return this.isLinked ? this.netBeforeExtras : Math.max(0, this.netBeforeExtras - this.extrasTotal);
    }

    /** Lo que paga hoy este cliente, antes de restar a los que se están agregando. */
    private get netBeforeExtras(): number {
        if (this.isUsd) return this.service.usdAmount || 0;
        if (this.isLinked) return ((this.service.kmPriceOverride || 0) * this.share) / 100;
        // Los que pagan un monto fijo se restan del total; al principal le queda el resto.
        const fixed = (this.service.linkedServices ?? []).reduce((sum: number, l: any) => sum + (+l.client_share_percentage < 100 ? 0 : Number(l.net_amount)), 0);
        return Math.max(0, (this.wholeClientNet * this.share) / 100 - fixed);
    }

    private get wholeClientNet(): number {
        if (this.service.serviceType === 'OTHER') {
            const fixed = this.service.kmPriceOverride || 0;
            let discount = 0;
            if (this.service.discountPercentage) {
                discount = fixed * (this.service.discountPercentage / 100);
            }
            return fixed - discount;
        }

        const km = this.service.kmTraveled || 0;
        const extraKm = this.service.extraKmTraveled || 0;
        const hours = this.service.waitingHours || 0;

        const kmPrice = this.service.kmPriceOverride || 0;
        const extraKmPrice = this.service.extraKmPriceOverride || 0;
        const hourPrice = this.service.hourPriceOverride || 0;

        let subtotal = (km * kmPrice) + (extraKm * extraKmPrice) + (hours * hourPrice);

        // Surcharge logic (a partir de la 6ta hora vale doble)
        if (this.service.applyWaitingSurcharge && hours > 5) {
            subtotal += (hours - 5) * hourPrice * 1; // +100%
        }

        let discount = 0;
        if (this.service.discountPercentage) {
            discount = subtotal * (this.service.discountPercentage / 100);
        }

        return subtotal - discount;
    }

    // Helper to get the base net amount before discount and reimbursables
    private getServiceNetBase(service: any): number {
        if (service.serviceType === 'OTHER') {
            return service.kmPriceOverride !== undefined ? service.kmPriceOverride : (service.km_price_snapshot || 0);
        }

        // Prioritize UI bindings (camelCase) over DB raw data (snake_case)
        const km = service.kmTraveled !== undefined ? service.kmTraveled : (service.km_traveled || 0);
        const extraKm = service.extraKmTraveled !== undefined ? service.extraKmTraveled : (service.extra_km_traveled || 0);
        const hours = service.waitingHours !== undefined ? service.waitingHours : (service.waiting_hours || 0);

        const kmPrice = service.kmPriceOverride !== undefined ? service.kmPriceOverride : (service.km_price_snapshot || 0);
        const extraKmPrice = service.extraKmPriceOverride !== undefined ? service.extraKmPriceOverride : (service.extra_km_price_snapshot || 0);
        const hourPrice = service.hourPriceOverride !== undefined ? service.hourPriceOverride : (service.hour_price_snapshot || 0);

        let base = (km * kmPrice) + (extraKm * extraKmPrice) + (hours * hourPrice);

        // Surcharge (a partir de la 6ta hora vale doble)
        const applySurcharge = service.applyWaitingSurcharge !== undefined ? service.applyWaitingSurcharge : service.apply_waiting_surcharge;
        if (applySurcharge && hours > 5) {
            base += (hours - 5) * hourPrice * 1; // +100%
        }

        return base;
    }

    get calculateClientTotal(): number {
        let total = this.calculateClientNet;
        if (this.isUsd) return total;

        if (!this.legacyNoVat && (this.service.billingType === 'OFFICIAL_A' || this.service.billingType === 'MONOTRIBUTO')) {
             const rate = this.service.taxRatePercentage ?? 21;
             total = total * (1 + rate / 100);
        }
        return total;
    }

    /** "$ 1.500,00 y USD 80,00": un total por moneda, nunca sumados. */
    get reimbursableTotals(): string {
        return ['ARS', 'USD']
            .map((currency) => ({ currency, total: (this.service?.clientReimbursables ?? []).reduce((sum: number, r: any) => sum + ((r.currency ?? 'ARS') === currency ? Number(r.amount || 0) : 0), 0) }))
            .filter((x) => x.total > 0)
            .map((x) => money(x.total, x.currency))
            .join(' y ');
    }

    /**
     * Cliente exento o consumidor final con servicio formal: el IVA va incluido
     * en el precio pero no se discrimina (Factura B). Lo decide el cliente, no
     * se marca a mano; el backend hace la misma cuenta.
     */
    get vatIncludedClient(): boolean {
        // Igual que el backend: un servicio guardado se ve como se guardó, salvo que cambie lo que define el IVA.
        if (this.service?.id && !this.vatInputsChanged) return !!this.service.isVatExempt;
        return this.clientVatIncluded;
    }

    /** Lo que correspondería hoy según la condición actual del cliente (rige desde el 1/10/2026). */
    private get clientVatIncluded(): boolean {
        const id = this.service?.clientIds?.[0];
        const client: any = id ? this.clientsList.find((c) => c.id === id) : null;
        const formal = this.service?.billingType === 'OFFICIAL_A' || this.service?.billingType === 'MONOTRIBUTO';
        const fromCutoff = !this.service?.startDate || new Date(this.service.startDate) >= new Date('2026-10-01T03:00:00Z');
        return formal && fromCutoff && (client?.iva_condition === 'EXENTO' || client?.iva_condition === 'CONSUMIDOR_FINAL');
    }

    /** Cliente, facturación y fecha con que se abrió el servicio: si cambian, el IVA se recalcula. */
    private savedVatInputs: { clientId: number | undefined; billingType: string | undefined; startDate: number } | null = null;

    private get vatInputsChanged(): boolean {
        const saved = this.savedVatInputs;
        if (!saved || this.service?.applyClientVatCondition) return true;
        return saved.clientId !== this.service?.clientIds?.[0] || saved.billingType !== this.service?.billingType || saved.startDate !== new Date(this.service?.startDate).getTime();
    }

    /** El servicio se guardó con una condición de IVA y el cliente hoy tiene otra. */
    get clientVatChanged(): boolean {
        return !!this.service?.id && !this.vatInputsChanged && !this.legacyNoVat && !!this.service.isVatExempt !== this.clientVatIncluded;
    }

    applyClientVatCondition() {
        this.service.applyClientVatCondition = true;
    }

    get currentClientIvaLabel(): string {
        const id = this.service?.clientIds?.[0];
        const client: any = id ? this.clientsList.find((c) => c.id === id) : null;
        return client?.iva_condition ? labelOf(IVA_CONDITION_LABELS, client.iva_condition) : 'sin condición cargada';
    }

    get firstClientIvaLabel(): string {
        const id = this.service?.clientIds?.[0];
        const client: any = id ? this.clientsList.find((c) => c.id === id) : null;
        return client?.iva_condition === 'EXENTO' ? 'exento' : 'consumidor final';
    }

    /** En una factura vigente: los importes, el cliente y el tipo de facturación no se cambian (el backend tampoco lo deja). */
    get billedLocked(): boolean {
        const s: any = this.service;
        return !!s?.id && !!(s.invoiceId || s.invoice);
    }

    /**
     * Exentos de antes de octubre 2026 (como Lepa): se guardaron con facturación con IVA pero IVA en cero, y así quedan.
     * Igual que el backend: se mira lo guardado, no la marca de exento (en los viejos no siempre está).
     */
    get legacyNoVat(): boolean {
        const s: any = this.service;
        return !!s?.id && (s.billing_type === 'OFFICIAL_A' || s.billing_type === 'MONOTRIBUTO') && Number(s.tax_amount) === 0 && Number(s.net_amount) > 0;
    }

    get calculateClientTax(): number {
        if (!this.isUsd && !this.legacyNoVat && (this.service.billingType === 'OFFICIAL_A' || this.service.billingType === 'MONOTRIBUTO')) {
            const rate = this.service.taxRatePercentage ?? 21;
            return this.calculateClientNet * (rate / 100);
        }
        return 0;
    }

    /** Lo que cobra el chofer principal. */
    get calculateDriverTotal(): number {
        if (this.isLinked) return 0;
        if (this.isUsd) return this.service.usdDriverAmount || 0;
        if (this.service.serviceType === 'OTHER') {
            return this.service.driverKmPriceOverride || 0;
        }

        const km = this.service.kmTraveled || 0;
        const hours = this.service.waitingHours || 0;
        const kmPrice = this.service.driverKmPriceOverride || 0;
        const hourPrice = this.service.driverHourPriceOverride || 0;

        return (km * kmPrice) + (hours * hourPrice);
    }

    // Summary View State
    selectedServices: Service[] = [];

    isMobileSelected(s: Service): boolean {
        return this.selectedServices.some(sel => sel.id === s.id);
    }

    toggleMobileSelection(s: Service) {
        const idx = this.selectedServices.findIndex(sel => sel.id === s.id);
        if (idx === -1) this.selectedServices.push(s);
        else this.selectedServices.splice(idx, 1);
    }
    summaryDialog: boolean = false;
    summaryConfig: { subtotal: number; tax: number; total: number; hasPesos: boolean; usd: number | null } = { subtotal: 0, tax: 0, total: 0, hasPesos: true, usd: null };
    reportNotes: string = '';

    // Group Notes Editing State
    groupNotesDialogVisible: boolean = false;
    editingGroupNotes: string = '';
    private editingGroupOriginalNotes = '';
    editingGroupPurchaseOrder: string = '';
    editingGroupId: number | null = null;
    savingGroupNotes: boolean = false;

    openEditGroupNotes(group: any) {
        if (!group) return;
        this.editingGroupId = group.id;
        this.editingGroupNotes = group.notes || '';
        this.editingGroupOriginalNotes = this.editingGroupNotes;
        this.editingGroupPurchaseOrder = group.purchaseOrder || '';
        this.groupNotesDialogVisible = true;
    }

    async saveGroupNotes() {
        if (!this.editingGroupId) return;
        this.savingGroupNotes = true;
        try {
            // Las notas sólo se mandan si cambiaron: cambiar sólo la OC no regenera el PDF del reporte.
            const notes = this.editingGroupNotes !== this.editingGroupOriginalNotes ? this.editingGroupNotes : undefined;
            await this.serviceService.updateGroupNotes(this.editingGroupId, notes, this.editingGroupPurchaseOrder);
            this.messageService.add({severity: 'success', summary: 'Éxito', detail: 'Reporte actualizado.'});
            this.groupNotesDialogVisible = false;
            this.loadAllData();
        } catch(error) {
            console.error(error);
            this.messageService.add({severity: 'error', summary: 'Error', detail: 'No se pudieron actualizar los comentarios.'});
        } finally {
            this.savingGroupNotes = false;
        }
    }

    openSummary() {
        if (!this.selectedServices.length) return;
        // Pesos y dólares pueden ir juntos, salvo que haya algo para facturar (el backend tampoco lo deja).
        const billable = this.selectedServices.filter((s: any) => s.currency !== 'USD' && (s.billingType !== 'INFORMAL' || s.invoiceId));
        if (billable.length && this.selectedServices.some((s) => s.currency === 'USD')) {
            this.messageService.add({ severity: 'warn', summary: 'Hay dólares y servicios para facturar', detail: `Los servicios en USD no se facturan: armá un reporte aparte para los que llevan factura (${billable.map((s) => '#' + s.id).join(', ')}).`, life: 8000 });
            return;
        }
        this.reportNotes = '';
        this.calculateSummaryTotal();
        this.summaryDialog = true;
    }

    calculateSummaryTotal() {
        let subtotal = 0;
        let tax = 0;
        const inUsd = this.selectedServices.filter((s) => s.currency === 'USD');

        this.selectedServices.forEach((s: any) => {
            if (s.currency === 'USD') return; // va en su propio total
            // Logic to calculate Net and Tax for each service
            // Note: If using Row Data, s.total_amount might handle it?
            // BUT backend update logic puts Total = Net + Tax.
            // So s.total_amount IS the final.
            // We need to derive Net and Tax if they are not stored separately or if we want to recalc.
            // If we migrated and populated, `net_amount` and `tax_amount` are in DB.
            // BUT `loadAllData` currently fetches existing struct.
            // I should use `net_amount` and `tax_amount` properties IF they exist.
            // If not, calculate.

            let sNet = 0;
            let sTax = 0;

            // Prefer DB props if available
            if (s.net_amount !== undefined) {
                 sNet = Number(s.net_amount);
                 sTax = Number(s.tax_amount || 0);
            } else {
                 // Fallback (e.g. optimistic UI before reload or old data)
                 // Start with s.total_amount (which was previously net)
                 // This is tricky during migration transition.
                 // let's assume total_amount is Net unless we know otherwise.
                 // But wait, users said logic changed -> total includes tax.
                 // If data is old, total = net, tax = 0.
                 // If data is new, net + tax = total.
                 // Safest: Recalculate based on values
                 const km = Number(s.km_traveled || s.kmTraveled || 0);
                 // Need prices snapshot... usually in row.
                 // This is becoming complex to do client side accurately for summary without trusting DB.
                 // Let's trust `total_amount` is the FINAL price.
                 // If s.tax_amount exists, we use it.

                 const total = Number(s.total_amount || 0);
                 if (s.tax_amount && Number(s.tax_amount) > 0) {
                     sTax = Number(s.tax_amount);
                     sNet = total - sTax;
                 } else {
                     // Maybe it should have tax but doesn't?
                     const bType = s.billing_type || s.billingType;
                     if (bType === 'OFFICIAL_A' || bType === 'MONOTRIBUTO') {
                         // Should have tax. Implies total includes it?
                         // Or we should add it?
                         // Prior to migration, total didn't have tax.
                         // So if I add tax here, I might be double counting if backend already did.
                         // Given I just added backend logic, only newly saved services have tax.
                         // Old services have 0 tax.
                         // I will display what exists.
                         sNet = total;
                         sTax = 0;
                     } else {
                         sNet = total;
                         sTax = 0;
                     }
                 }
            }
            subtotal += sNet;
            tax += sTax;
        });

        this.summaryConfig.hasPesos = inUsd.length < this.selectedServices.length;
        this.summaryConfig.usd = inUsd.length ? inUsd.reduce((sum, s) => sum + clientTotal(s), 0) : null;
        this.summaryConfig.subtotal = subtotal;
        this.summaryConfig.tax = tax;
        this.summaryConfig.total = subtotal + tax;
    }

    getDiscountValue(service: any): number {
        if (!service.discountPercentage) return 0;
        // If total_amount includes tax, discount was applied to NET.
        // Discount Value = Net * (pct/100).
        // If we have net_amount, easy.

        let net = 0;
        if ((service as any).net_amount) {
            net = Number((service as any).net_amount);
            // Actually net_amount in DB is AFTER discount.
            // So Original Net = Net / (1 - rate).
            // Discount = Original Net - Net.
             const total = Number(service.total_amount || 0);
             // Let's use total for simplicity in UI list if exact math is hard.
             // Or better:
             const rate = service.discountPercentage / 100;
             const finalNet = Number((service as any).net_amount || service.total_amount);
             // Logic: net_amount is post-discount.
             const originalNet = finalNet / (1 - rate);
             return originalNet - finalNet;
        }

        // Fallback for old data
        const total = Number(service.total_amount || service.totalAmount || 0);
        const rate = service.discountPercentage / 100;
        const originalPrice = total / (1 - rate);
        return originalPrice - total;
    }

    getServiceNet(service: any): number {
        if (service.currency === 'USD') return clientTotal(service);
        if (service.net_amount && Number(service.net_amount) > 0) {
            return Number(service.net_amount);
        }
        if (service.tax_amount && Number(service.tax_amount) > 0) {
             return Number(service.total_amount || 0) - Number(service.tax_amount);
        }
        return Number(service.total_amount || service.totalAmount || 0);
    }

    refinedNextStatus(service: any): string | null {
        if (service.status === 'PAID' || service.status === 'CANCELLED') return null;

        const current = service.status;
        const client = (service.clients && service.clients.length > 0) ? service.clients[0] : {};
        const sendDetails = client.send_details !== false;
        const sendInvoices = client.send_invoices !== false;

        // Flow: CREATED -> PENDING -> [PENDING_DETAILS] -> [PENDING_INVOICE] -> [INVOICED] -> PAYMENT_PENDING -> PAID

        // La parte de otro cliente pasa a Pendiente sola, con el servicio principal.
        if (current === 'CREATED') return service.linkedToId ? null : 'PENDING';

        if (current === 'PENDING') {
            if (sendDetails) return 'PENDING_DETAILS';

            // Skip Invoice Step for Informal
            if (service.billingType === 'INFORMAL') {
                return 'PAYMENT_PENDING';
            }

            if (sendInvoices) return 'PENDING_INVOICE';
            return 'PAYMENT_PENDING';
        }

        // Disable arrow for manual/batch flows
        if (current === 'PENDING_DETAILS') {
            return null;
        }

        if (current === 'PENDING_INVOICE') {
            return null;
        }

        if (current === 'INVOICED') {
            return 'PAYMENT_PENDING';
        }

        if (current === 'PAYMENT_PENDING') {
            return 'PAID';
        }

        return null;
    }

    // --- Service Grouping & Reporting ---

    async generateReport() {
        if (!this.selectedServices || this.selectedServices.length === 0) return;

        // 1. Validate Same Client
        const firstService = this.selectedServices[0];
        const firstClientId = (firstService.clientIds && firstService.clientIds.length > 0) ? firstService.clientIds[0] : null;

        // Fallback to clients array check
        let currentClientId = firstClientId;
        if (!currentClientId) {
             const clientObj = (firstService as any).clients && (firstService as any).clients.length > 0 ? (firstService as any).clients[0] : null;
             if (!clientObj) {
                this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Los servicios deben tener cliente asignado' });
                return;
             }
             currentClientId = clientObj.id;
        }

        const mixed = this.selectedServices.some(s => {
             const cId = (s.clientIds && s.clientIds.length > 0) ? s.clientIds[0] : ((s as any).clients?.[0]?.id);
             return cId !== currentClientId;
        });

        if (mixed) {
             this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Todos los servicios seleccionados deben pertenecer al mismo cliente principal.' });
             return;
        }

        // 2. Aviso si se mezclan servicios informales con servicios a facturar (suele ser un error de selección)
        const informalCount = this.selectedServices.filter(s => ((s as any).billing_type || (s as any).billingType) === 'INFORMAL').length;
        const invoiceableCount = this.selectedServices.length - informalCount;

        if (informalCount > 0 && invoiceableCount > 0) {
             this.confirmationService.confirm({
                 header: 'Tipos de facturación mezclados',
                 message: `Estás por generar un reporte con <b>${invoiceableCount}</b> servicio(s) a facturar y <b>${informalCount}</b> servicio(s) sin factura mezclados.<br>Esto suele ser un error de selección.<br><br>¿Confirmás que es correcto?`,
                 icon: 'pi pi-exclamation-triangle',
                 acceptLabel: 'Sí, continuar',
                 rejectLabel: 'Cancelar',
                 acceptButtonProps: { severity: 'warn' },
                 rejectButtonProps: { severity: 'secondary', outlined: true },
                 accept: () => this.executeGenerateReport(currentClientId as number)
             });
             return;
        }

        await this.executeGenerateReport(currentClientId as number);
    }

    private async executeGenerateReport(currentClientId: number) {
        try {
            this.loading = true;
            await this.serviceService.createGroup(this.selectedServices.map(s => s.id!), currentClientId, this.reportNotes);

            this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Reporte generado y servicios agrupados.' });
            this.summaryDialog = false;
            this.selectedServices = [];
            this.reportNotes = ''; // Reset notes
            this.loadAllData(); // Refresh to move them to next status
        } catch (error: any) {
            console.error(error);
            this.messageService.add({ severity: 'error', summary: 'Error', detail: error?.error?.error ?? 'Falló la generación del reporte.' });
        } finally {
            this.loading = false;
        }
    }

    // --- Billing Dialog ---
    billingDialogVisible: boolean = false;
    billingPresetClientId: number | null = null;

    /** Abre Facturar; si los servicios elegidos son todos del mismo cliente, ya viene elegido. */
    openBilling() {
        const ids = this.selectedServices.map((s) => s.clientIds?.[0]);
        this.billingPresetClientId = ids.length && ids.every((id) => id === ids[0]) ? (ids[0] ?? null) : null;
        this.billingDialogVisible = true;
    }

    downloadInvoicePdf(invoice: any) {
        this.invoiceService.downloadPdf(invoice.id, invoice.invoiceNumber).catch(() =>
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo descargar la factura.' })
        );
    }

    openNote(invoice: any) {
        this.noteInvoice = invoice;
    }

    // --- Grouped View ---
    isGroupedView: boolean = true;
    isCalendarView: boolean = false;

    toggleGroupView() {
        if (this.isGroupedView) {
            // Sort by Group Code (Ungrouped/Null last)
            this.services.sort((a: any, b: any) => {
                const codeA = a.serviceGroup?.code || '';
                const codeB = b.serviceGroup?.code || '';

                // If code is missing (empty), push to end? Or start?
                // Let's grouping together.
                if (codeA === codeB) return 0;
                if (!codeA) return 1; // Nulls last
                if (!codeB) return -1;

                return codeA.localeCompare(codeB);
            });
        } else {
             // Restore Default Sort: StartDate Desc
             this.services.sort((a: any, b: any) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());
        }
        // Si había una columna elegida para ordenar, se respeta en la nueva vista.
        const dt = this.dt1;
        if (dt?.sortField) this.sortServices({ data: this.services, field: dt.sortField, order: dt.sortOrder });
    }

    async openReport(service: any) {
        const group = service.serviceGroup;
        if (!group) return;

        const name = group.code ? group.code + '.pdf' : group.pdfUrl ? this.fileService.fileName(group.pdfUrl) : null;
        if (!name) {
             this.messageService.add({severity:'warn', summary:'Sin Reporte', detail:'Este grupo no tiene reporte generado.'});
             return;
        }
        try {
             await this.fileService.open('reports', name);
        } catch (err) {
             console.error(err);
             this.messageService.add({severity:'error', summary:'Error', detail:'No se pudo abrir el reporte.'});
        }
    }

    /**
     * Cambio manual del estado de un grupo desde el selector (sólo admin).
     *
     * Arrastra a todos los servicios del grupo — menos los cancelados, que el
     * backend deja donde están — así que se confirma antes de mandarlo.
     */
    confirmGroupStatusChange(group: any, newStatus: string) {
        if (!group || !newStatus || group.status === newStatus) return;

        const previous = group.status;
        const label = this.groupStatuses.find(s => s.value === newStatus)?.label ?? newStatus;
        const count = this.services.filter(s => s.serviceGroup?.id === group.id).length;

        this.confirmationService.confirm({
            header: 'Cambiar estado del grupo',
            message: `Vas a pasar el grupo <b>${group.code}</b> a <b>${label}</b>.<br>Esto cambia el estado de sus <b>${count}</b> servicio(s), salvo los cancelados.<br><br>¿Confirmás?`,
            icon: 'pi pi-exclamation-triangle',
            acceptLabel: 'Sí, cambiar',
            rejectLabel: 'Cancelar',
            acceptButtonProps: { severity: 'warn' },
            rejectButtonProps: { severity: 'secondary', outlined: true },
            accept: () => {
                this.serviceService.updateGroupStatus(group.id, newStatus).then(() => {
                    this.messageService.add({ severity: 'success', summary: 'Actualizado', detail: `Grupo ${group.code} en ${label}` });
                    this.loadAllData();
                }).catch(err => {
                    console.error(err);
                    group.status = previous; // el select ya se movió: lo devolvemos
                    const detail = err?.error?.error ?? 'No se pudo actualizar el estado del grupo';
                    this.messageService.add({ severity: 'error', summary: 'Error', detail });
                });
            },
            reject: () => { group.status = previous; }
        });
    }

    changeGroupStatus(groupCode: string, newStatus: string) {
         if (!groupCode) return;

         const service = this.services.find(s => s.serviceGroup?.code === groupCode);
         if (!service || !service.serviceGroup) return;

         this.serviceService.updateGroupStatus(service.serviceGroup.id, newStatus).then(() => {
             this.messageService.add({ severity: 'success', summary: 'Actualizado', detail: 'Reporte pasado a ' + this.getGroupStatusLabel(newStatus) });
             this.loadAllData();
         }).catch(err => {
             console.error(err);
             this.messageService.add({ severity: 'error', summary: 'Error', detail: err?.error?.error ?? 'No se pudo actualizar el estado' });
         });
    }

    getGroupStatusLabel(status: string): string {
        return labelOf(GROUP_STATUS_LABELS, status);
    }

    // --- Historial de estados ---

    historyDialogVisible = false;
    historyLoading = false;
    historyTitle = '';
    historyShowsEntity = false;
    historyEntries: any[] = [];
    historyTimeline: any[] | null = null;
    historySourceLabels: Record<string, string> = {
        FLOW: 'Avance normal',
        FORCED: 'Forzado por admin',
        GROUP: 'Movido con el reporte',
        SYNC: 'Recalculado por sus servicios',
        REPORT: 'Armado del reporte',
        INVOICE: 'Facturación',
        DETAILS: 'Envío de detalles',
        ASSISTANT: 'Asistente IA',
        CREATE: 'Alta',
        TRIP: 'Siguió al servicio principal',
        AUDIT: 'Registro anterior'
    };

    timelineStyle(kind: string): { icon: string; circle: string } {
        switch (kind) {
            case 'alta': return { icon: 'pi-plus', circle: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300' };
            case 'estado': return { icon: 'pi-flag', circle: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300' };
            case 'estado-reporte': return { icon: 'pi-folder', circle: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300' };
            case 'baja': return { icon: 'pi-trash', circle: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300' };
            default: return { icon: 'pi-pencil', circle: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300' };
        }
    }

    async openServiceHistory(service: any) {
        this.historyTitle = `Historial del servicio #${service.id}`;
        this.historyEntries = [];
        this.historyTimeline = [];
        this.historyLoading = true;
        this.historyDialogVisible = true;
        try {
            this.historyTimeline = await this.serviceService.getServiceTimeline(service.id);
        } catch (err) {
            console.error(err);
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo cargar el historial' });
        } finally {
            this.historyLoading = false;
        }
    }

    openGroupHistory(group: any) {
        this.showHistory(`Historial del reporte ${group.code}`, true, () => this.serviceService.getGroupStatusHistory(group.id));
    }

    private async showHistory(title: string, showsEntity: boolean, load: () => Promise<any[]>) {
        this.historyTitle = title;
        this.historyTimeline = null;
        this.historyShowsEntity = showsEntity;
        this.historyEntries = [];
        this.historyLoading = true;
        this.historyDialogVisible = true;
        try {
            this.historyEntries = await load();
        } catch (err) {
            console.error(err);
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo cargar el historial' });
        } finally {
            this.historyLoading = false;
        }
    }

    openEditInvoice(service: any) {
        this.editingInvoice = { id: service.invoiceId, clientId: service.clientIds?.[0] ?? null, form: invoiceFormFrom(service.invoice) };
        this.invoiceServices = this.services.filter(s => s.invoiceId === service.invoiceId);
        this.selectedInvoiceServices = [...this.invoiceServices];
        this.editInvoiceDialog = true;
    }

    hideEditInvoiceDialog() {
        this.editInvoiceDialog = false;
    }

    async saveInvoiceNumber() {
        if (!this.editingInvoice.id || !isInvoiceFormComplete(this.editingInvoice.form)) return;
        if (this.selectedInvoiceServices.length === 0) {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Debe seleccionar al menos un servicio' });
            return;
        }

        try {
            const serviceIds = this.selectedInvoiceServices.map(s => s.id);
            await this.invoiceService.updateInvoice(this.editingInvoice.id, this.editingInvoice.form, serviceIds);
            this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Factura actualizada' });
            this.hideEditInvoiceDialog();
            this.loadAllData();
        } catch (error: any) {
            console.error(error);
            this.messageService.add({ severity: 'error', summary: 'Error', detail: error?.error?.error ?? 'No se pudo actualizar la factura' });
        }
    }
}
