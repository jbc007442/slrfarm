'use client'
import Image from 'next/image';
export default function AuthHeader({text,subtext}){
    return <>
		<div className='row'>
			<div className='col-md-12 text-center'>
				<div><Image src="/assets/images/logo/logo.png" alt="logo" width={146} height={48}/></div>
				<div><p className='auth-title'>{text}</p>{subtext ? <p className='auth-subtitle'>{subtext}</p> : ''}</div>
			</div> 
		</div>
    </>
 }