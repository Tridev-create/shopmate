'use client';
import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

function CheckoutForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const plan = searchParams.get('plan') || 'pro';
  const billing = searchParams.get('billing') || 'annual';

  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'qr'>('card');

  // Define pricing based on plan and billing
  const getPrice = () => {
    const isAnnual = billing === 'annual';
    switch (plan) {
      case 'basic': return isAnnual ? 7580 : 790;
      case 'pro': return isAnnual ? 26400 : 2750;
      case 'enterprise': return isAnnual ? 91200 : 9500;
      default: return 2750;
    }
  };

  const getPlanName = () => {
    switch (plan) {
      case 'basic': return 'แพ็กเกจร้านค้า Basic';
      case 'pro': return 'แพ็กเกจร้านค้า Pro';
      case 'enterprise': return 'แพ็กเกจร้านค้า Enterprise';
      default: return 'แพ็กเกจร้านค้า';
    }
  };

  const basePrice = getPrice();
  const tax = basePrice * 0.07;
  const totalPrice = basePrice + tax;

  const formatPrice = (num: number) => num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const billingText = billing === 'annual' ? 'รอบบิลรายปี' : 'รอบบิลรายเดือน';

  const handlePaymentSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsProcessing(true);

    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center py-xl w-full relative overflow-hidden min-h-screen">
      {/* Decorative background elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary-fixed rounded-full mix-blend-multiply filter blur-[100px] opacity-40 z-0"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-tertiary-fixed rounded-full mix-blend-multiply filter blur-[100px] opacity-40 z-0"></div>

      <div className="w-full max-w-5xl z-10 grid grid-cols-1 md:grid-cols-12 gap-lg items-start relative">
        
        {/* Left Column: Order Summary */}
        <div className="md:col-span-5 flex flex-col gap-md">
          <div className="bg-surface-container-lowest rounded-xl shadow-sm p-md flex flex-col gap-md">
            <h2 className="font-headline-md text-headline-md text-on-surface">สรุปคำสั่งซื้อ</h2>
            <div className="flex items-center gap-sm pb-md border-b border-outline-variant">
              <div className="w-16 h-16 rounded-xl bg-primary flex items-center justify-center shrink-0 shadow-sm">
                <span className="font-display-lg text-2xl font-bold text-on-primary">SM</span>
              </div>
              <div className="flex-1">
                <h3 className="font-label-md text-label-md text-on-surface">{getPlanName()}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">{billingText}</p>
              </div>
              <div className="font-price-display text-price-display text-on-surface">฿{formatPrice(basePrice)}</div>
            </div>

            <div className="flex flex-col gap-sm py-sm border-b border-outline-variant">
              <div className="flex justify-between items-center">
                <span className="font-body-md text-body-md text-on-surface-variant">ยอดรวม</span>
                <span className="font-body-md text-body-md text-on-surface">฿{formatPrice(basePrice)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-body-md text-body-md text-on-surface-variant">ภาษี (7%)</span>
                <span className="font-body-md text-body-md text-on-surface">฿{formatPrice(tax)}</span>
              </div>
            </div>

            <div className="flex justify-between items-center pt-xs">
              <span className="font-headline-md text-headline-md text-on-surface">ยอดชำระสุทธิ</span>
              <span className="font-display-lg text-display-lg text-primary">฿{formatPrice(totalPrice)}</span>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="flex justify-center gap-md py-sm">
            <div className="flex items-center gap-xs text-on-surface-variant">
              <span className="material-symbols-outlined text-[20px]">lock</span>
              <span className="font-label-md text-label-md">ชำระเงินปลอดภัย</span>
            </div>
            <div className="flex items-center gap-xs text-on-surface-variant">
              <span className="material-symbols-outlined text-[20px]">verified</span>
              <span className="font-label-md text-label-md">รับประกันการคืนเงิน</span>
            </div>
          </div>
        </div>

        {/* Right Column: Payment & Confirmation Area */}
        <div className="md:col-span-7 flex flex-col gap-md relative w-full h-[500px]">
          {/* State 1: Payment Form */}
          <div
            className={`absolute inset-0 bg-surface-container-lowest rounded-xl shadow-md p-md md:p-lg flex flex-col gap-md w-full transition-all duration-500 transform ${
              isSuccess ? 'scale-95 opacity-0 pointer-events-none' : 'scale-100 opacity-100'
            }`}
          >
            <div className="flex justify-between items-center mb-sm">
              <h2 className="font-headline-md text-headline-md text-on-surface">เลือกวิธีชำระเงิน</h2>
              <div className="flex gap-sm">
                <button
                  onClick={() => setPaymentMethod('card')}
                  className={`px-sm py-xs rounded-full font-label-md text-label-md flex items-center gap-xs transition-colors ${
                    paymentMethod === 'card'
                      ? 'bg-primary-container text-on-primary-container'
                      : 'bg-surface-container text-on-surface-variant hover:bg-surface-variant'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">credit_card</span> บัตรเครดิต
                </button>
                <button
                  onClick={() => setPaymentMethod('qr')}
                  className={`px-sm py-xs rounded-full font-label-md text-label-md flex items-center gap-xs transition-colors ${
                    paymentMethod === 'qr'
                      ? 'bg-primary-container text-on-primary-container'
                      : 'bg-surface-container text-on-surface-variant hover:bg-surface-variant'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">qr_code_scanner</span> คิวอาร์โค้ด
                </button>
              </div>
            </div>

            {paymentMethod === 'card' ? (
              <form className="flex flex-col gap-gutter h-full" onSubmit={handlePaymentSubmit}>
                <div className="flex flex-col gap-xs">
                  <label className="font-label-md text-label-md text-on-surface-variant">ชื่อบนบัตร</label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    className="w-full px-sm py-sm rounded-lg border border-surface-variant bg-surface-bright focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-shadow font-body-md text-body-md text-on-surface shadow-sm focus:shadow-md"
                  />
                </div>

                <div className="flex flex-col gap-xs">
                  <label className="font-label-md text-label-md text-on-surface-variant">หมายเลขบัตร</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      placeholder="0000 0000 0000 0000"
                      className="w-full pl-sm pr-10 py-sm rounded-lg border border-surface-variant bg-surface-bright focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-shadow font-body-md text-body-md text-on-surface shadow-sm focus:shadow-md"
                    />
                    <span className="material-symbols-outlined absolute right-sm top-1/2 -translate-y-1/2 text-on-surface-variant">
                      credit_card
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-gutter">
                  <div className="flex flex-col gap-xs">
                    <label className="font-label-md text-label-md text-on-surface-variant">วันหมดอายุ</label>
                    <input
                      type="text"
                      required
                      placeholder="MM/YY"
                      className="w-full px-sm py-sm rounded-lg border border-surface-variant bg-surface-bright focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-shadow font-body-md text-body-md text-on-surface shadow-sm focus:shadow-md"
                    />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label className="font-label-md text-label-md text-on-surface-variant">รหัส CVC</label>
                    <input
                      type="text"
                      required
                      placeholder="123"
                      className="w-full px-sm py-sm rounded-lg border border-surface-variant bg-surface-bright focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-shadow font-body-md text-body-md text-on-surface shadow-sm focus:shadow-md"
                    />
                  </div>
                </div>

                <div className="pt-sm mt-auto">
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full bg-primary-container text-on-primary-container rounded-lg py-sm px-md font-label-md text-label-md flex justify-center items-center gap-xs hover:opacity-90 transition-opacity relative overflow-hidden"
                  >
                    <span className={`${isProcessing ? 'opacity-0' : 'opacity-100'} transition-opacity`}>
                      ชำระเงิน ฿{formatPrice(totalPrice)}
                    </span>
                    {isProcessing && (
                      <span className="material-symbols-outlined animate-spin absolute">
                        progress_activity
                      </span>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex flex-col items-center justify-center h-full gap-md">
                <div className="p-sm bg-white rounded-xl shadow-sm border border-surface-variant">
                  {/* Mock QR Code generated with CSS for demonstration */}
                  <div className="w-48 h-48 bg-[url('https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg')] bg-contain bg-no-repeat bg-center opacity-80"></div>
                </div>
                <div className="text-center">
                  <p className="font-body-md text-body-md text-on-surface-variant mb-xs">สแกนเพื่อชำระเงินผ่านแอปธนาคารของคุณ</p>
                  <p className="font-label-md text-label-md text-primary">ยอดชำระ: ฿{formatPrice(totalPrice)}</p>
                </div>
                <div className="mt-auto w-full">
                  <button
                    onClick={() => handlePaymentSubmit()}
                    disabled={isProcessing}
                    className="w-full bg-primary-container text-on-primary-container rounded-lg py-sm px-md font-label-md text-label-md flex justify-center items-center gap-xs hover:opacity-90 transition-opacity relative overflow-hidden"
                  >
                    <span className={`${isProcessing ? 'opacity-0' : 'opacity-100'} transition-opacity`}>
                      จำลองการสแกนสำเร็จ
                    </span>
                    {isProcessing && (
                      <span className="material-symbols-outlined animate-spin absolute">
                        progress_activity
                      </span>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* State 2: Success Confirmation */}
          <div
            className={`absolute inset-0 bg-surface-container-lowest rounded-xl shadow-md p-md md:p-lg flex flex-col items-center justify-center text-center gap-md w-full transition-all duration-500 transform ${
              isSuccess ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'
            }`}
          >
            <div className="w-24 h-24 rounded-full bg-primary-container flex items-center justify-center mb-sm text-on-primary-container">
              <span className="material-symbols-outlined text-[48px]">check_circle</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">ชำระเงินสำเร็จ!</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[24rem]">
              แพ็กเกจของคุณถูกต่ออายุเรียบร้อยแล้ว ใบเสร็จถูกจัดส่งไปยังอีเมลของคุณ
            </p>

            <div className="bg-surface-container rounded-lg p-sm w-full max-w-[24rem] flex justify-between items-center mt-sm">
              <span className="font-body-md text-body-md text-on-surface-variant">หมายเลขอ้างอิง:</span>
              <span className="font-label-md text-label-md text-on-surface">#QO-88392-A</span>
            </div>

            <Link href="/dashboard/store/subscription">
              <button className="mt-md px-lg py-sm bg-surface-container-highest text-on-surface border border-outline font-label-md text-label-md rounded-lg hover:bg-surface-variant transition-colors shadow-sm hover:shadow-md">
                กลับสู่หน้าหลัก
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">กำลังโหลดข้อมูล...</div>}>
      <CheckoutForm />
    </Suspense>
  );
}
