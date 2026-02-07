
import { FaCheck, FaInfoCircle } from 'react-icons/fa';
import { Button } from '../common/Button';

interface PricingCardProps {
    title: string;
    subtitle?: string;
    price: string;
    period?: string;
    description?: string;
    features: string[];
    limits?: string[];
    highlight?: boolean;
    addOns?: { name: string; price: string; desc: string }[];
    buttonText?: string;
    buttonVariant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'outline-white';
}

const PricingCard = ({
    title,
    subtitle,
    price,
    period,
    description,
    features,
    limits,
    highlight = false,
    addOns = [],
    buttonText = "Get Started",
    buttonVariant = "secondary"
}: PricingCardProps) => (
    <div className={`relative flex flex-col p-8 rounded-3xl ${highlight ? 'bg-gradient-to-b from-brand-blue to-black border-brand-accent/50 text-white shadow-xl ring-1 ring-brand-accent/50 transform scale-105 z-10' : 'bg-zinc-900 text-white border border-gray-800 shadow-lg'} transition-all duration-300`}>
        {highlight && (
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-brand-accent text-navy-deep text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide shadow-lg shadow-brand-accent/20">
                Most Popular
            </div>
        )}

        <div className="mb-8">
            <h3 className={`text-xl font-bold mb-2 ${highlight ? 'text-white' : 'text-white'} `}>{title}</h3>
            {subtitle && <p className={`text-sm ${highlight ? 'text-gray-200' : 'text-gray-400'} `}>{subtitle}</p>}
        </div>

        <div className="mb-8">
            <div className="flex items-baseline">
                <span className="text-4xl font-extrabold tracking-tight text-white">{price}</span>
                {period && <span className={`ml-2 text-sm ${highlight ? 'text-gray-200' : 'text-gray-400'} `}>{period}</span>}
            </div>
            {description && <p className={`mt-4 text-sm leading-relaxed ${highlight ? 'text-gray-100' : 'text-gray-400'} `}>{description}</p>}
        </div>

        <div className="flex-1 mb-8">
            <div className="space-y-6">
                <div>
                    <h4 className={`text-xs font-bold uppercase tracking-wider mb-4 ${highlight ? 'text-brand-accent' : 'text-white'} `}>Includes</h4>
                    <ul className="space-y-4">
                        {features.map((feature, idx) => (
                            <li key={idx} className="flex items-start">
                                <FaCheck className={`flex-shrink-0 w-4 h-4 mt-1 ${highlight ? 'text-brand-accent' : 'text-brand-accent'} `} />
                                <span className={`ml-3 text-sm ${highlight ? 'text-gray-100' : 'text-gray-200'} `}>{feature}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {limits && limits.length > 0 && (
                    <div>
                        <h4 className={`text-xs font-bold uppercase tracking-wider mb-4 mt-6 ${highlight ? 'text-gray-400' : 'text-gray-400'} `}>Limits</h4>
                        <ul className="space-y-4">
                            {limits.map((limit, idx) => (
                                <li key={idx} className="flex items-start opacity-75">
                                    <FaInfoCircle className={`flex-shrink-0 w-4 h-4 mt-1 ${highlight ? 'text-gray-400' : 'text-gray-400'} `} />
                                    <span className={`ml-3 text-sm ${highlight ? 'text-gray-300' : 'text-gray-300'} `}>{limit}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {addOns && addOns.length > 0 && (
                    <div className={`p-4 rounded-xl ${highlight ? 'bg-zinc-900/50 border border-white/10' : 'bg-black border border-gray-800'} `}>
                        <h4 className={`text-xs font-bold uppercase tracking-wider mb-3 ${highlight ? 'text-brand-accent' : 'text-brand-accent'} `}>Available Add-Ons</h4>
                        <ul className="space-y-3">
                            {addOns.map((addon, idx) => (
                                <li key={idx} className="text-sm">
                                    <div className={`font-semibold ${highlight ? 'text-white' : 'text-white'} `}>{addon.name}</div>
                                    <div className={`text-xs ${highlight ? 'text-gray-300' : 'text-gray-300'} `}>{addon.price}</div>
                                    <p className={`text-xs mt-1 ${highlight ? 'text-gray-400' : 'text-gray-400'} `}>{addon.desc}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>

        <Button variant={buttonVariant} fullWidth size="lg">
            {buttonText}
        </Button>
    </div>
);

export const Pricing = () => {
    return (
        <>
            <section className="py-24 bg-black relative overflow-hidden" id="pricing">
                {/* Background Details */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-brand-blue/10 blur-3xl rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-brand-accent/5 blur-3xl rounded-full transform -translate-x-1/2 translate-y-1/2"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold text-white mb-4">Simple, Transparent Pricing</h2>
                        <p className="text-gray-400 text-lg">
                            Choose the plan that fits your operation. All plans include core scheduling features.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                        {/* Tier 3 - Free Trial */}
                        <PricingCard
                            title="Free Trial"
                            subtitle="Full Features, Limited Data"
                            price="Free"
                            period="/ 14 days"
                            description="Experience the full power of Crop Gun with limits on data volume. No credit card required."
                            features={[
                                "Full access to scheduling & polling",
                                "Live BOM & solar weather data",
                                "Cashflow forecasting enabled",
                                "1 Administrator user",
                                "Up to 2 Operators"
                            ]}
                            limits={[
                                "Max 10 jobs total",
                                "No exports or integrations",
                                "Read-only after 14 days"
                            ]}
                            buttonText="Start Free Trial"
                            buttonVariant="outline-white"
                        />

                        {/* Tier 1 - Administrator */}
                        <PricingCard
                            highlight={true}
                            title="Administrator"
                            subtitle="Full Access & Control"
                            price="$365"
                            period="AUD + GST / user / year"
                            description="For owners, chief pilots, and operations managers requiring command of the entire system."
                            features={[
                                "Unlimited jobs & scheduling rules",
                                "Full system control & user management",
                                "Client notifications & attachments",
                                "Financial tracking & forecasting",
                                "Outlook / Calendar integration",
                                "Reports & compliance logs"
                            ]}
                            addOns={[
                                {
                                    name: "Operator / Contractor Seat",
                                    price: "$182.50 AUD + GST / year",
                                    desc: "View & execution access for pilots and crew. Mobile app access included."
                                }
                            ]}
                            buttonText="Get Started"
                            buttonVariant="secondary"
                        />

                        {/* Tier 2 - Enterprise */}
                        <PricingCard
                            title="Enterprise"
                            subtitle="Fleet & Organisation Account"
                            price="$2,495"
                            period="AUD + GST / year"
                            description="Complete package for larger organisations needing fleet-wide management and data isolation."
                            features={[
                                "Includes 1 Administrator",
                                "Includes up to 10 Operators",
                                "Fleet-level scheduling views",
                                "Organisation-wide data isolation",
                                "Centralized billing & management",
                                "Priority support"
                            ]}
                            addOns={[
                                {
                                    name: "Additional Operator",
                                    price: "$182.50 AUD / user / year",
                                    desc: "Scale your fleet as needed."
                                },
                                {
                                    name: "Additional Administrator",
                                    price: "$365.00 AUD / user / year",
                                    desc: "Add more management seats."
                                }
                            ]}
                            buttonText="Contact Sales"
                            buttonVariant="outline-white"
                        />
                    </div>
                </div>
            </section>

            <section className="py-24 bg-white border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h3 className="text-2xl font-bold text-black mb-4">Understanding User Roles</h3>
                        <p className="text-gray-500">Crop Gun gives you granular control over your team's access.</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {/* Administrator Role */}
                        <div className="relative group p-8 bg-white rounded-3xl border border-gray-200 shadow-sm hover:shadow-2xl hover:shadow-brand-blue/10 hover:border-brand-blue/50 hover:-translate-y-2 transition-all duration-500 overflow-hidden">
                            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity duration-500 transform group-hover:scale-110 group-hover:rotate-12">
                                <span className="text-8xl text-brand-blue font-black select-none">A</span>
                            </div>

                            <div className="relative z-10">
                                <div className="w-14 h-14 bg-brand-blue/5 rounded-2xl flex items-center justify-center text-brand-blue mb-6 group-hover:bg-brand-blue group-hover:text-white transition-all duration-500 shadow-sm group-hover:shadow-lg group-hover:shadow-brand-blue/30">
                                    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                </div>

                                <h4 className="text-2xl font-bold text-black mb-2 group-hover:text-brand-blue transition-colors duration-300">Administrator</h4>
                                <span className="inline-block px-3 py-1 bg-brand-blue/10 text-brand-blue text-xs font-bold uppercase tracking-wider rounded-full mb-6 group-hover:bg-brand-blue group-hover:text-white transition-colors duration-500">Full Access</span>

                                <p className="text-gray-600 mb-8 leading-relaxed">
                                    The command center. Admins manage billing, invite users, create jobs, and configure the entire system.
                                </p>

                                <ul className="space-y-4">
                                    <li className="flex items-center text-sm text-gray-700 group-hover:translate-x-1 transition-transform duration-300 delay-75">
                                        <div className="w-2 h-2 rounded-full bg-brand-blue mr-3 shadow-sm group-hover:shadow-md group-hover:shadow-brand-blue/50"></div>
                                        <span>Manage Subscriptions & Billing</span>
                                    </li>
                                    <li className="flex items-center text-sm text-gray-700 group-hover:translate-x-1 transition-transform duration-300 delay-100">
                                        <div className="w-2 h-2 rounded-full bg-brand-blue mr-3 shadow-sm group-hover:shadow-md group-hover:shadow-brand-blue/50"></div>
                                        <span>Job Creation & Scheduling</span>
                                    </li>
                                    <li className="flex items-center text-sm text-gray-700 group-hover:translate-x-1 transition-transform duration-300 delay-150">
                                        <div className="w-2 h-2 rounded-full bg-brand-blue mr-3 shadow-sm group-hover:shadow-md group-hover:shadow-brand-blue/50"></div>
                                        <span>User Invites & Permissions</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Operator Role */}
                        <div className="relative group p-8 bg-white rounded-3xl border border-gray-200 shadow-sm hover:shadow-2xl hover:shadow-brand-accent/10 hover:border-brand-accent/50 hover:-translate-y-2 transition-all duration-500 overflow-hidden">
                            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity duration-500 transform group-hover:scale-110 group-hover:rotate-12">
                                <span className="text-8xl text-brand-accent font-black select-none">O</span>
                            </div>

                            <div className="relative z-10">
                                <div className="w-14 h-14 bg-brand-accent/10 rounded-2xl flex items-center justify-center text-brand-black mb-6 group-hover:bg-brand-accent group-hover:text-brand-black transition-all duration-500 shadow-sm group-hover:shadow-lg group-hover:shadow-brand-accent/30">
                                    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>

                                <h4 className="text-2xl font-bold text-black mb-2 group-hover:text-brand-black transition-colors duration-300">Operator</h4>
                                <span className="inline-block px-3 py-1 bg-brand-accent/20 text-brand-accent text-xs font-bold uppercase tracking-wider rounded-full mb-6 group-hover:bg-brand-accent group-hover:text-brand-black transition-colors duration-500">Field Ready</span>

                                <p className="text-gray-600 mb-8 leading-relaxed">
                                    Focused on execution. Operators view assigned jobs, update status, and monitor weather conditions.
                                </p>

                                <ul className="space-y-4">
                                    <li className="flex items-center text-sm text-gray-700 group-hover:translate-x-1 transition-transform duration-300 delay-75">
                                        <div className="w-2 h-2 rounded-full bg-brand-accent mr-3 shadow-sm group-hover:shadow-md group-hover:shadow-brand-accent/50"></div>
                                        <span>View Assigned Jobs</span>
                                    </li>
                                    <li className="flex items-center text-sm text-gray-700 group-hover:translate-x-1 transition-transform duration-300 delay-100">
                                        <div className="w-2 h-2 rounded-full bg-brand-accent mr-3 shadow-sm group-hover:shadow-md group-hover:shadow-brand-accent/50"></div>
                                        <span>Update Job Status</span>
                                    </li>
                                    <li className="flex items-center text-sm text-gray-700 group-hover:translate-x-1 transition-transform duration-300 delay-150">
                                        <div className="w-2 h-2 rounded-full bg-brand-accent mr-3 shadow-sm group-hover:shadow-md group-hover:shadow-brand-accent/50"></div>
                                        <span>View Weather & Maps</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};
