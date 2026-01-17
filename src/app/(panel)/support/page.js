
"use client"
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Support() {
    const [activeCategory, setActiveCategory] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');

    const categories = [
        {
            id: 0,
            title: 'Know Your Customer (KYC)',
            subtitle: 'Know Your Customer (KYC)',
            icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 6h18v12H3V6zm0-2a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H3z" fill="currentColor" /><circle cx="8.5" cy="11.5" r="2.5" fill="currentColor" /><path d="M4.5 16.5h8c0-2.21-1.79-4-4-4s-4 1.79-4 4z" fill="currentColor" /><path d="M16.5 10l-1.5 1.5-2.5-2.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><circle cx="17" cy="8" r="4" stroke="currentColor" strokeWidth="2" /></svg>
        },
        {
            id: 1,
            title: 'Bank Account Verification (BAV)',
            subtitle: 'Verify your bank account details',
            icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18M5 21v-7M19 21v-7M9 10a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-4zM12 2L2 7l10 5 10-5-10-5z" /></svg>
        },
        {
            id: 2,
            title: 'Sign up and Login',
            subtitle: 'Help with all your profile related queries',
            icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3" /></svg>
        },
        {
            id: 3,
            title: 'Security',
            subtitle: 'Guideline to strengthen your profile security',
            icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><rect x="8" y="10" width="8" height="6" rx="1" /><path d="M10 10V8a2 2 0 0 1 4 0v2" /></svg>
        },
        {
            id: 4,
            title: 'INR Deposit & Withdrawal',
            subtitle: 'Help in deposit/withdrawal for INR',
            icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M9 8h6" /><path d="M9 12h6" /><path d="M9 16h6" /><path d="M12 8v8" /></svg>
        },
        {
            id: 5,
            title: 'Crypto Deposit & Withdrawal',
            subtitle: 'Help with deposit/withdrawal in crypto',
            icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M9 8h4.5a2.5 2.5 0 0 1 0 5H9z" /><path d="M9 13h5.5a2.5 2.5 0 0 1 0 5H9z" /><path d="M10 8V6" /><path d="M14 8V6" /><path d="M10 18v2" /><path d="M14 18v2" /></svg>
        },
        {
            id: 6,
            title: 'TDS (Tax Deducted at Source)',
            subtitle: 'Verify you Tax Deductions',
            icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l-9 4.5 9 4.5 9-4.5L12 2z" /><path d="M3 13.5l9 4.5 9-4.5" /><path d="M3 18l9 4.5 9-4.5" /><path d="M12 11V2" /></svg>
        },
        {
            id: 7,
            title: 'Trading',
            subtitle: 'Help with all your Trading Transactions',
            icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>
        },
        {
            id: 8,
            title: 'Farm',
            subtitle: 'Help with all your Trading Transactions',
            icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg>
        },
    ];

    const faqs = [
        { id: 1, question: 'Why is my transaction status showing the message "KYC needed"?' },
        { id: 2, question: 'How to transfer funds from your Home bank to our Union Bank Account using Quick Bank Transfer (IMPS/RTGS)?' },
        { id: 3, question: 'How does this affect CoinDCX users?' },
        { id: 4, question: 'What happens if the account transferred is different from the account I have selected in the CoinDCX app for fund transfer?' },
        { id: 5, question: 'How much time do you charge for Quick Bank Transfer?' },
        { id: 6, question: 'What is the deposit amount limit for Quick Bank Transfer?' },
        { id: 7, question: 'Does this change affect any payment options too?' },
        { id: 8, question: 'What is the processing time for Quick Bank Transfer?' },
        { id: 9, question: 'How to complete KYC verification?' },
        { id: 10, question: 'How to deposit funds using UPI?' },
        { id: 11, question: 'How to enable two-factor authentication?' },
        { id: 12, question: 'Understanding trading fees and charges?' },
        { id: 13, question: 'Does this change affect any payment options too?' },
    ];

    const filteredFaqs = faqs.filter(faq => faq.question.toLowerCase().includes(searchQuery.toLowerCase()));

    return (
        <div className="inner-section">
            <div className="container">
                <div className="row justify-content-center mb-5">
                    <div className="col-lg-8 text-center">
                        <h2 className="text-white font-weight-bold mb-3" style={{ fontSize: '32px' }}>How can we help you?</h2>
                        <p className="text-gray mb-4">Search our knowledge base or browse categories below</p>

                        <div className="position-relative mx-auto" style={{ maxWidth: '600px' }}>
                            <i className="fa fa-search position-absolute text-gray support-search-icon"></i>
                            <input
                                type="text"
                                className="form-control support-search-input"
                                placeholder="Search for help articles..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                <div className="row">
                    {/* Left Sidebar - Categories */}
                    <div className="col-lg-4 mb-4">
                        <div className="card mb-3">
                            <h6 className="text-white mb-3 font-weight-bold">Help Categories</h6>
                            <div className="list-group support-categories">
                                {categories.map((category) => (
                                    <button
                                        key={category.id}
                                        className={`list-group-item list-group-item-action d-flex align-items-center p-3 mb-2 support-category-item ${activeCategory === category.id ? 'active' : ''}`}
                                        onClick={() => setActiveCategory(category.id)}
                                    >
                                        <div className="Category-icon mr-3 d-flex align-items-center justify-content-center support-category-icon-box text-gray">
                                            {category.icon}
                                        </div>
                                        <div className="text-left w-100">
                                            <h6 className="mb-0 font-14 font-weight-bold">{category.title}</h6>
                                            <small className="text-gray font-12 support-category-subtitle">{category.subtitle}</small>
                                        </div>
                                        <i className="fa fa-angle-right text-gray ml-2"></i>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Still Need Help Card */}
                        <div className="card border-0 support-contact-card">
                            <div className="card-body p-4">
                                <div className="mb-3">
                                    <div className="d-flex align-items-center justify-content-center bg-orange rounded icon-box mb-3 support-contact-icon-box">
                                        <i className="fa fa-comment-o text-white font-20"></i>
                                    </div>
                                    <h5 className="text-white font-weight-bold">Still Need Help?</h5>
                                    <p className="text-gray font-13 mt-2">Can't find what you're looking for? Our support team is here to help you 24/7.</p>
                                </div>
                                <div className="mb-2">
                                    <p className="text-white font-13 mb-2"><i className="fa fa-envelope-o mr-2 text-gray"></i> support@infliv.com</p>
                                    <p className="text-white font-13 mb-2"><i className="fa fa-phone mr-2 text-gray"></i> +91 1800-123-4567</p>
                                    <p className="text-white font-13"><i className="fa fa-clock-o mr-2 text-gray"></i> 24/7 Available</p>
                                </div>
                                <button className="btn btn-dark-orange w-100 mt-3 font-weight-bold support-contact-btn">Contact Support</button>
                            </div>
                        </div>
                    </div>

                    {/* Right Content - FAQs */}
                    <div className="col-lg-8">
                        <div className="card support-faq-card">
                            <div className="card-body p-0">
                                <div className="list-group list-group-flush">
                                    {filteredFaqs.map((faq) => (
                                        <div key={faq.id} className="list-group-item bg-transparent border-bottom border-secondary p-4 d-flex justify-content-between align-items-center support-faq-item">
                                            <span className="text-white font-14">{faq.question}</span>
                                            <i className="fa fa-angle-right text-gray"></i>
                                        </div>
                                    ))}
                                    {filteredFaqs.length === 0 && (
                                        <div className="p-5 text-center text-gray">No results found for "{searchQuery}"</div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
