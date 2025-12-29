'use client'
import Image from 'next/image';
export default function NoDataFound({ text, subText }) {
    return <>
        <Image src="/assets/images/nodata.png" width={150} height={150} alt='nodata' loading="lazy" className="pt-1 pb-1" />
        <p className='mb-3 no-data-title'>{text}</p>
        <p className='no-data-text'>{subText}</p>
    </>
}