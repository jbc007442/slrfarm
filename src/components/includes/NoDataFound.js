'use client'
import Image from 'next/image';
export default function NoDataFound({text}){
    return <>
		<Image src="/assets/user/images/nodata.jpg" width={50} height={50} alt='nodata' className="pt-5 pb-5 nodataimg"/>
        <p><b className="text-black">{text}</b></p>
    </>
 }