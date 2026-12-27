import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { environment } from '../../environments/environment';
import { Client } from './client.service';
import { Driver } from './driver.service';
import { Vehicle } from './vehicle.service';
import { Expense } from './expense.service';

export interface ClientReimbursable {
  id?: number;
  description: string;
  amount: number;
  currency?: 'ARS' | 'USD';
  photoUrls?: string[];
  serviceId?: number;
}

export interface ServiceTask {
  id?: number;
  description: string;
  done?: boolean;
  notifyReminder?: boolean;
  customReminderAt?: Date | string | null;
  serviceId?: number;
}

export interface Service {
  id?: number;
  startDate: Date | string;
  endDate?: Date | string;

  serviceType: string;

  origin?: string;
  destination?: string;
  details?: string;
  vehicleTypeRequested?: string;

  // Pricing Overrides (Split Rates)
  kmPriceOverride?: number;
  hourPriceOverride?: number;
  driverKmPriceOverride?: number;
  driverHourPriceOverride?: number;

  kmTraveled?: number;
  waitingHours?: number;
  discountPercentage?: number;

  net_amount?: number;
  tax_amount?: number;
  total_amount?: number;
  driver_amount?: number;
  status: string;

  billingType?: string;
  taxRatePercentage?: number;

  clients?: Client[];
  drivers?: Driver[];
  vehicles?: Vehicle[];

  clientIds?: number[];
  driverIds?: number[];
  vehicleIds?: number[];

  expenses?: Expense[];
  clientReimbursables?: ClientReimbursable[];
  tasks?: ServiceTask[];

  serviceGroupId?: number;
  serviceGroup?: any; // Add typing later if needed

  /** 'USD': montos cerrados en usd_amount y usd_driver_amount; los de pesos van en 0. */
  currency?: 'ARS' | 'USD';
  usd_amount?: number;
  usd_driver_amount?: number;
  /** Servicio en USD con el chofer en pesos: su pago va en driver_amount. */
  driver_in_pesos?: boolean;
  /** El pago a choferes guardado es la suma de los dos; este es el del segundo. */
  secondDriverId?: number | null;
  second_driver_amount?: number;
  secondSettlementId?: number | null;
  /** La parte de otro cliente de ese servicio: paga una parte, sin km, chofer ni auto. */
  linkedToId?: number | null;
  linkedServices?: { id: number; status: string; currency: string; total_amount: number; usd_amount: number; client_share_percentage: number; clients: { id: number; name: string }[] }[];
  client_share_percentage?: number;

  invoiceId?: number;
  invoice?: { id: number; invoiceNumber: string; status?: string };
  invoiceNumber?: string; // Flattened for display/filtering

  clientNames?: string;
  /** Los otros clientes que pagan el viaje, y cuántos pagan en total (para la tabla). */
  linkedNames?: string;
  payers?: number;
  driverNames?: string;
  isVatExempt?: boolean;
  /** Al guardar, recalcular el IVA incluido con la condición actual del cliente. */
  applyClientVatCondition?: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class ServiceService {
    private apiUrl = environment.apiUrl + 'services';

    constructor(private http: HttpClient) {}

    async getServices(filters: any = {}): Promise<Service[]> {
        return await firstValueFrom(this.http.get<Service[]>(this.apiUrl, { params: filters }));
    }

    async createService(service: any): Promise<Service> {
        return await firstValueFrom(this.http.post<Service>(this.apiUrl, service));
    }

    async createBulkServices(services: any[]): Promise<any> {
        return await firstValueFrom(this.http.post<any>(`${this.apiUrl}/bulk`, { services }));
    }

    async updateService(id: number, service: any): Promise<Service> {
        return await firstValueFrom(this.http.put<Service>(`${this.apiUrl}/${id}`, service));
    }

    async deleteService(id: number): Promise<void> {
        await firstValueFrom(this.http.delete(`${this.apiUrl}/${id}`));
    }

    async toggleTask(taskId: number, done: boolean): Promise<ServiceTask> {
        return await firstValueFrom(this.http.patch<ServiceTask>(`${this.apiUrl}/tasks/${taskId}`, { done }));
    }

    async createGroup(serviceIds: number[], clientId: number, notes?: string, purchaseOrder?: string) {
        return firstValueFrom(this.http.post<any>(environment.apiUrl + 'groups', { serviceIds, clientId, notes, purchaseOrder }));
    }

    async getGroups(params?: any) {
        return firstValueFrom(this.http.get<any[]>(environment.apiUrl + 'groups', { params }));
    }

    async updateGroupStatus(id: number, status: string) {
        return firstValueFrom(this.http.patch(environment.apiUrl + 'groups/' + id + '/status', { status }));
    }

    async getServiceStatusHistory(id: number): Promise<any[]> {
        return firstValueFrom(this.http.get<any[]>(`${this.apiUrl}/${id}/status-history`));
    }

    async getServiceTimeline(id: number): Promise<any[]> {
        return firstValueFrom(this.http.get<any[]>(`${this.apiUrl}/${id}/timeline`));
    }

    async getGroupStatusHistory(id: number): Promise<any[]> {
        return firstValueFrom(this.http.get<any[]>(environment.apiUrl + 'groups/' + id + '/status-history'));
    }

    /** Notas del reporte y la orden de compra del cliente (sale en la fila de la factura). */
    /** Lo que no se manda no cambia. Cambiar sólo la OC no regenera el PDF del reporte. */
    async updateGroupNotes(id: number, notes: string | undefined, purchaseOrder?: string) {
        return firstValueFrom(this.http.patch(environment.apiUrl + 'groups/' + id, { ...(notes !== undefined ? { notes } : {}), ...(purchaseOrder !== undefined ? { purchaseOrder } : {}) }));
    }
}
