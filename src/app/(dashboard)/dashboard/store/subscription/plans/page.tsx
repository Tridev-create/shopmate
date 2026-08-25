'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function PlansPage() {
  const [isAnnual, setIsAnnual] = useState(true);

  const billingSuffix = isAnnual ? '/ปี' : '/เดือน';
  const billingQuery = isAnnual ? 'annual' : 'monthly';

  const proPrice = isAnnual ? "26,400" : "2,750";

  return (
    <div className="px-margin-mobile md:px-margin-desktop py-xl max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="text-center mb-xl">
        <h1 className="font-display-lg text-display-lg text-on-surface mb-sm">
          ยกระดับร้านค้าของคุณ
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-lg">
          สมัครแพ็กเกจ ShopMate Pro เพื่อปลดล็อกฟีเจอร์ทั้งหมดสำหรับการจัดการร้านค้าออนไลน์ของคุณ
        </p>

        {/* Modern Billing Toggle (Segmented Control) */}
        <div className="flex items-center justify-center p-1 bg-surface-container-high rounded-full w-fit mx-auto gap-1">
          <button 
            onClick={() => setIsAnnual(false)}
            className={`px-lg py-sm font-label-md text-label-md rounded-full transition-colors flex items-center gap-xs ${!isAnnual ? 'bg-surface shadow-sm text-on-surface' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            รายเดือน
          </button>
          <button 
            onClick={() => setIsAnnual(true)}
            className={`px-lg py-sm font-label-md text-label-md rounded-full transition-colors flex items-center gap-xs ${isAnnual ? 'bg-surface shadow-sm text-on-surface' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            รายปี 
            <span className="text-primary-container bg-primary text-[10px] leading-none px-2 py-1 rounded-full font-bold">
              ประหยัด 20%
            </span>
          </button>
        </div>
      </div>

      {/* Pricing Table (Single Card) */}
      <div className="flex justify-center w-full px-4">
        {/* Professional Plan (Highlighted) */}
        <div className="bg-surface-container-lowest rounded-[16px] p-lg shadow-md ring-2 ring-primary relative flex flex-col w-full max-w-[400px] z-10 mx-auto">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 whitespace-nowrap">
            <span className="bg-primary text-on-primary font-label-md text-label-md text-xs px-4 py-1 rounded-full uppercase tracking-wider">
              ยอดนิยม
            </span>
          </div>
          <div className="mb-lg mt-sm text-center">
            <h3 className="font-headline-md text-headline-md text-on-surface mb-xs">แพ็กเกจร้านค้า Pro</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-md">
              ครบครันสำหรับธุรกิจที่กำลังเติบโต
            </p>
            <div className="flex items-baseline justify-center gap-1">
              <span className="font-display-lg text-display-lg text-primary">฿{proPrice}</span>
              <span className="font-body-md text-body-md text-on-surface-variant">{billingSuffix}</span>
            </div>
            {isAnnual && <p className="text-xs text-on-surface-variant mt-1">เฉลี่ย ฿2,200/เดือน</p>}
          </div>
          <div className="mb-lg">
            <Link href={`/dashboard/store/subscription/checkout?plan=pro&billing=${billingQuery}`}>
              <button className="w-full bg-primary text-on-primary font-label-md text-label-md py-3 rounded-lg shadow-md hover:opacity-90 transition-opacity">
                สมัครแพ็กเกจ
              </button>
            </Link>
          </div>
          <div className="flex-1">
            <p className="font-label-md text-label-md text-on-surface mb-md text-left">สิทธิประโยชน์ที่ได้รับ:</p>
            <ul className="space-y-sm text-left">
              <li className="flex items-start gap-sm">
                <span className="material-symbols-outlined text-primary text-sm mt-0.5 shrink-0">check_circle</span>
                <span className="font-body-md text-body-md text-on-surface-variant">ลงสินค้าได้สูงสุด 2,500 ชิ้น</span>
              </li>
              <li className="flex items-start gap-sm">
                <span className="material-symbols-outlined text-primary text-sm mt-0.5 shrink-0">check_circle</span>
                <span className="font-body-md text-body-md text-on-surface-variant">ระบบจัดการคลังสินค้าและใบสั่งซื้อ</span>
              </li>
              <li className="flex items-start gap-sm">
                <span className="material-symbols-outlined text-primary text-sm mt-0.5 shrink-0">check_circle</span>
                <span className="font-body-md text-body-md text-on-surface-variant">ระบบวิเคราะห์ยอดขายเชิงลึก</span>
              </li>
              <li className="flex items-start gap-sm">
                <span className="material-symbols-outlined text-primary text-sm mt-0.5 shrink-0">check_circle</span>
                <span className="font-body-md text-body-md text-on-surface-variant">บริการช่วยเหลือพิเศษ 24 ชม.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
