'use client'
import Image from 'next/image';
export default function NoDataFound({ text, subText }) {
    return <>
        <Image src="/assets/images/nodata.png" width={50} height={50} alt='nodata' className="pt-5 pb-5 nodataimg" />
        <p className='mb-3 no-data-title'>{text}</p>
        <p className='no-data-text'>{subText}</p>
    </>
}