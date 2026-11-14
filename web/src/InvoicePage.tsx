import {Invoice} from './invoiceType.ts';

import InvoiceTable from './InvoiceTable.tsx';

export default function InvoicePage() {
        const invoices: Invoice[] = [
            {
                id: 1,
                amount: 520354,
                status: 'pending',
                issueDate: '2026-10-01',
                dueDate: '2026-10-31',
                customer: {
                    id:1,
                    name: 'Construtora Meridiano',
                    email: 'comercial@meridiano.com.br'
                }
            },
            {
                id: 2,
                amount: 320000,
                status: 'paid',
                issueDate: '2026-09-01',
                dueDate: '2026-09-30',
                customer: {
                    id: 2,
                    name: 'Construtora Alpha',
                    email: 'contato@construtoraalpha.com.br'
                }
            },
            {
                id: 3,
                amount: 150000,
                status: 'pending',
                issueDate: '2026-08-01',
                dueDate: '2026-08-31',
                customer: {
                    id: 3,
                    name: 'Construtora Beta',
                    email: 'contato@construtorabeta.com.br'
                }
            }
        ];

        return <>
            <h1>Faturas</h1>
            
            <main>
                <InvoiceTable datas={invoices} />
            </main>
        </>;
    }