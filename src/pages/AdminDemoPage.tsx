import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '@/src/lib/currency';
import { updateDocumentMeta } from '@/src/lib/seo';
import { orderService } from '@/src/services/orderService';
import { productService } from '@/src/services/productService';
import { useAppStore } from '@/src/store/useAppStore';
import { Order, Product } from '@/src/types';

export function AdminDemoPage() {
  const { currency } = useAppStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [tab, setTab] = useState<'products' | 'orders'>('products');

  useEffect(() => {
    updateDocumentMeta({
      title: 'Catalog & Orders (Admin Demo)',
      description: 'Read-only demo view of Deshi mock products and orders.',
    });
    Promise.all([productService.listProducts(), orderService.listAllOrders()]).then(
      ([prods, ords]) => {
        setProducts(prods);
        setOrders(ords);
      }
    );
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-subtle-border pb-6">
        <div>
          <span className="inline-block text-[11px] font-semibold uppercase tracking-widest px-2.5 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed mb-2">
            Demo View Only
          </span>
          <h1 className="font-serif text-3xl text-primary">Deshi Operations Overview (Demo)</h1>
          <p className="text-sm text-on-surface-variant mt-1">
            Inspects data directly from <code>productService</code> and <code>orderService</code>.
          </p>
        </div>

        <div className="inline-flex border border-subtle-border rounded bg-crisp-white p-1">
          <button
            type="button"
            onClick={() => setTab('products')}
            className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded ${
              tab === 'products' ? 'bg-primary-container text-on-primary' : 'text-charcoal-text'
            }`}
          >
            Products ({products.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('orders')}
            className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded ${
              tab === 'orders' ? 'bg-primary-container text-on-primary' : 'text-charcoal-text'
            }`}
          >
            Orders ({orders.length})
          </button>
        </div>
      </header>

      {tab === 'products' ? (
        <div className="overflow-x-auto bg-crisp-white border border-subtle-border rounded-lg">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-subtle-border bg-surface-container-low text-xs uppercase tracking-wider text-secondary">
                <th className="py-3.5 px-4">Product</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Cluster</th>
                <th className="py-3.5 px-4 text-right">Price</th>
                <th className="py-3.5 px-4 text-right">Stock</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-subtle-border">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-surface-container-low/60">
                  <td className="py-3 px-4 font-medium text-primary">
                    <Link to={`/product/${p.slug}`} className="hover:underline">
                      {p.name.en}
                    </Link>
                  </td>
                  <td className="py-3 px-4 text-on-surface-variant capitalize">{p.category}</td>
                  <td className="py-3 px-4 text-on-surface-variant">{p.artisanDistrict}</td>
                  <td className="py-3 px-4 text-right tabular-nums font-medium">
                    {formatPrice(p.priceBdt, currency)}
                  </td>
                  <td className="py-3 px-4 text-right tabular-nums">{p.stock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="overflow-x-auto bg-crisp-white border border-subtle-border rounded-lg">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-subtle-border bg-surface-container-low text-xs uppercase tracking-wider text-secondary">
                <th className="py-3.5 px-4">Order #</th>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Location</th>
                <th className="py-3.5 px-4">Payment</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-subtle-border">
              {orders.map((o) => (
                <tr key={o.orderNumber} className="hover:bg-surface-container-low/60">
                  <td className="py-3 px-4 font-semibold text-primary tabular-nums">
                    <Link
                      to={`/track-order?order=${encodeURIComponent(o.orderNumber)}&phone=${encodeURIComponent(o.customer.phone)}`}
                      className="hover:underline"
                    >
                      {o.orderNumber}
                    </Link>
                  </td>
                  <td className="py-3 px-4">
                    <p className="font-medium text-charcoal-text">{o.customer.name}</p>
                    <p className="text-xs text-outline tabular-nums">{o.customer.phone}</p>
                  </td>
                  <td className="py-3 px-4 text-on-surface-variant">
                    {o.customer.district}, {o.customer.division}
                  </td>
                  <td className="py-3 px-4 uppercase text-xs">{o.paymentMethod}</td>
                  <td className="py-3 px-4 text-primary font-medium">{o.status}</td>
                  <td className="py-3 px-4 text-right tabular-nums font-semibold">
                    {formatPrice(o.totalBdt, currency)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
