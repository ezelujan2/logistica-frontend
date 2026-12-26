import { Pipe, PipeTransform } from '@angular/core';
import { formatCurrency } from '@angular/common';

/** "$ 1.234,56" o "USD 1.234,56": los dólares siempre se leen como dólares. */
export function money(value: unknown, currency: string | null | undefined = 'ARS', digits = '1.2-2'): string {
    const usd = currency === 'USD';
    return formatCurrency(Number(value ?? 0), 'es-AR', usd ? 'USD' : '$', usd ? 'USD' : 'ARS', digits);
}

/** Lo que paga el cliente, en la moneda del servicio. */
export const clientTotal = (s: any): number => Number((s?.currency === 'USD' ? s.usd_amount : s?.total_amount) ?? 0);

/** Total de una liquidación: pesos y, si hay, dólares. Nunca sumados. */
export function settlementTotal(s: any): string {
    const pesos = Number(s?.totalAmount ?? 0);
    const usd = Number(s?.usd_total ?? 0);
    if (!usd) return money(pesos);
    return pesos ? `${money(pesos)} y ${money(usd, 'USD')}` : money(usd, 'USD');
}

@Pipe({ name: 'money', standalone: true })
export class MoneyPipe implements PipeTransform {
    transform = money;
}
