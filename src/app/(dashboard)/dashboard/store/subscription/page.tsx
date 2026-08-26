'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function SubscriptionPage() {
  const [isCancelled, setIsCancelled] = useState(false);

  const handleCancel = () => {
    if (window.confirm('Are you sure you want to cancel this plan? (Cancellation will take effect in the next billing cycle)')) {
      setIsCancelled(true);
    }
  };

  return (
    <>
      <header className="mb-xl flex flex-col md:flex-row md:items-center justify-between gap-md">
        <div>
          <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-xs">
            Plan Management
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Review and manage your store's subscription plan and billing details.
          </p>
        </div>
        <div className="flex items-center gap-sm">
          {!isCancelled ? (
            <button 
              onClick={handleCancel}
              className="px-md py-sm rounded-lg bg-surface text-error font-label-md text-label-md hover:bg-error-container hover:text-on-error-container transition-colors border border-transparent"
            >
              Cancel Plan
            </button>
          ) : (
            <button 
              onClick={() => setIsCancelled(false)}
              className="px-md py-sm rounded-lg bg-surface text-tertiary font-label-md text-label-md hover:bg-surface-variant transition-colors border border-transparent"
            >
              Resubscribe
            </button>
          )}
          <Link
            href="/dashboard/store/subscription/plans"
            className="px-md py-sm rounded-lg bg-primary-container text-on-primary-container font-label-md text-label-md hover:opacity-90 transition-opacity"
          >
            Renew / Upgrade
          </Link>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
        {/* Plan Details & Usage */}
        <div className="lg:col-span-2 space-y-lg">
          {/* Current Plan Card */}
          <div className="bg-surface rounded-xl p-md shadow-sm border border-surface-variant">
            <div className="flex items-center justify-between mb-lg">
              <div className="flex items-center gap-sm">
                <div className="w-12 h-12 rounded-lg bg-tertiary-container flex items-center justify-center text-on-tertiary-container">
                  <span className="material-symbols-outlined text-2xl">workspace_premium</span>
                </div>
                <div>
                  <h2 className="font-headline-md text-headline-md text-on-surface">
                    ShopMate Pro Plan
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Billed Annually
                  </p>
                </div>
              </div>
              {!isCancelled ? (
                <span className="bg-secondary text-secondary-container px-sm py-xs rounded-full font-label-md text-label-md text-sm">
                  Active
                </span>
              ) : (
                <span className="bg-error-container text-on-error-container px-sm py-xs rounded-full font-label-md text-label-md text-sm">
                  Cancelled
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-md mb-lg">
              <div className="bg-surface-container-low rounded-lg p-sm border border-outline-variant/30">
                <p className="font-label-md text-label-md text-on-surface-variant mb-xs">
                  {isCancelled ? 'Plan End Date' : 'Next Billing Date'}
                </p>
                <p className="font-body-lg text-body-lg text-on-surface font-semibold">
                  Oct 24, 2025
                </p>
              </div>
              <div className="bg-surface-container-low rounded-lg p-sm border border-outline-variant/30">
                <p className="font-label-md text-label-md text-on-surface-variant mb-xs">
                  Next Payment Amount
                </p>
                <p className="font-body-lg text-body-lg text-on-surface font-semibold">
                  {isCancelled ? '-' : '฿2,750.00'}
                </p>
              </div>
            </div>

            {/* Usage Tracker */}
            <div>
              <div className="flex justify-between items-end mb-sm">
                <p className="font-label-md text-label-md text-on-surface">Product Listings</p>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  <span className="text-on-surface font-semibold">1,204</span> / 2,500 items
                </p>
              </div>
              <div className="w-full h-2 bg-surface-variant rounded-full overflow-hidden">
                <div className="h-full bg-tertiary rounded-full" style={{ width: '48%' }}></div>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm mt-xs text-right">
                48% used
              </p>
            </div>
          </div>

          {/* Billing History */}
          <div className="bg-surface rounded-xl p-md shadow-sm border border-surface-variant">
            <h3 className="font-headline-md text-headline-md text-on-surface mb-md">
              Billing History
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-surface-variant">
                    <th className="py-sm font-label-md text-label-md text-on-surface-variant font-medium">Date</th>
                    <th className="py-sm font-label-md text-label-md text-on-surface-variant font-medium">Description</th>
                    <th className="py-sm font-label-md text-label-md text-on-surface-variant font-medium text-right">Amount</th>
                    <th className="py-sm font-label-md text-label-md text-on-surface-variant font-medium text-center">Receipt</th>
                  </tr>
                </thead>
                <tbody className="font-body-md text-body-md">
                  <tr className="border-b border-surface-variant/50 hover:bg-surface-container-low transition-colors">
                    <td className="py-sm text-on-surface whitespace-nowrap">Oct 24, 2024</td>
                    <td className="py-sm text-on-surface-variant">ShopMate Pro Plan - Annual</td>
                    <td className="py-sm text-on-surface text-right font-medium">฿2,750.00</td>
                    <td className="py-sm text-center">
                      <button className="text-tertiary hover:opacity-80 transition-opacity">
                        <span className="material-symbols-outlined">download</span>
                      </button>
                    </td>
                  </tr>
                  <tr className="border-b border-surface-variant/50 hover:bg-surface-container-low transition-colors">
                    <td className="py-sm text-on-surface whitespace-nowrap">Oct 24, 2023</td>
                    <td className="py-sm text-on-surface-variant">ShopMate Pro Plan - Annual</td>
                    <td className="py-sm text-on-surface text-right font-medium">฿2,750.00</td>
                    <td className="py-sm text-center">
                      <button className="text-tertiary hover:opacity-80 transition-opacity">
                        <span className="material-symbols-outlined">download</span>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sidebar (Payment Methods) */}
        <div className="space-y-lg">
          <div className="bg-surface rounded-xl p-md shadow-sm border border-surface-variant">
            <div className="flex justify-between items-center mb-md">
              <h3 className="font-headline-md text-headline-md text-on-surface">Payment Method</h3>
              <button className="text-tertiary font-label-md text-label-md text-sm hover:underline">Edit</button>
            </div>
            <div className="flex items-start gap-sm p-sm bg-surface-container-low rounded-lg border border-outline-variant/30 mb-sm">
              <span className="material-symbols-outlined text-on-surface-variant">credit_card</span>
              <div>
                <p className="font-body-md text-body-md text-on-surface font-medium">Visa ending in 4242</p>
                <p className="font-label-md text-label-md text-on-surface-variant text-sm">Expires 12/26</p>
              </div>
            </div>
            {!isCancelled && (
              <p className="font-body-md text-body-md text-on-surface-variant text-sm">
                This card will be charged automatically on the next billing date.
              </p>
            )}
            {isCancelled && (
              <p className="font-body-md text-body-md text-error text-sm">
                Your plan has been cancelled and you will not be charged in the next billing cycle.
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
