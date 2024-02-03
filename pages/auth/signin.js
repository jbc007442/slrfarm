import Link from "next/link"
import { useState } from "react"

export default function SignIn() {
    return (
		<>
                <h4 className="text-center mb-4">Sign In</h4>
                <div className="form-group">
                    <label className="mb-1"><strong>Email</strong></label>
                    <input type="email" className="form-control" placeholder="Email"/>
                </div>
                <div className="form-group">
                    <label className="mb-1"><strong>Password</strong></label>
                    <input type="password" className="form-control" value="Password"/>
                </div>
                <div className="text-center mt-4">
                    <button className="btn btn-primary btn-block" >Next</button>
                </div>
                <div className="new-account mt-3">
                    <p>Don't have an account? <Link href="/auth/signup"  className="text-primary">Sign up</Link></p>
                </div>
                
            </>	 
    )
}