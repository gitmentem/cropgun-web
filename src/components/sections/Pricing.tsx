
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
    <div className={`relative flex flex-col p-8 rounded-3xl h-full ${highlight ? 'bg-white border-brand-blue ring-1 ring-brand-blue shadow-2xl transform lg:scale-105 z-10' : 'bg-white text-brand-blue border border-gray-200 shadow-lg'} transition-all duration-300`}>
        {highlight && (
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-brand-accent text-brand-blue text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide shadow-lg shadow-brand-accent/20">
                Most Popular
            </div>
        )}

        <div className="mb-8">
            <h3 className={`text-xl font-bold mb-2 ${highlight ? 'text-brand-blue' : 'text-brand-blue'} `}>{title}</h3>
            {subtitle && <p className={`text-sm ${highlight ? 'text-gray-500' : 'text-gray-500'} `}>{subtitle}</p>}
        </div>

        <div className="mb-8">
            <div className="flex items-baseline">
                <span className="text-4xl font-extrabold tracking-tight text-brand-blue">{price}</span>
                {period && <span className={`ml-2 text-sm ${highlight ? 'text-gray-500' : 'text-gray-500'} `}>{period}</span>}
            </div>
            {description && <p className={`mt-4 text-sm leading-relaxed ${highlight ? 'text-gray-600' : 'text-gray-600'} `}>{description}</p>}
        </div>

        <div className="flex-1 mb-8">
            <div className="space-y-6">
                <div>
                    <h4 className={`text-xs font-bold uppercase tracking-wider mb-4 ${highlight ? 'text-brand-blue' : 'text-brand-blue'} `}>Includes</h4>
                    <ul className="space-y-4">
                        {features.map((feature, idx) => (
                            <li key={idx} className="flex items-start">
                                <FaCheck className={`flex-shrink-0 w-4 h-4 mt-1 ${highlight ? 'text-brand-accent' : 'text-brand-accent'} `} />
                                <span className={`ml-3 text-sm ${highlight ? 'text-gray-700' : 'text-gray-700'} `}>{feature}</span>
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
                                    <span className={`ml-3 text-sm ${highlight ? 'text-gray-600' : 'text-gray-600'} `}>{limit}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {addOns && addOns.length > 0 && (
                    <div className={`p-4 rounded-xl ${highlight ? 'bg-brand-blue/5 border border-brand-blue/10' : 'bg-gray-50 border border-gray-100'} `}>
                        <h4 className={`text-xs font-bold uppercase tracking-wider mb-3 ${highlight ? 'text-brand-blue' : 'text-brand-blue'} `}>Available Add-Ons</h4>
                        <ul className="space-y-3">
                            {addOns.map((addon, idx) => (
                                <li key={idx} className="text-sm">
                                    <div className={`font-semibold ${highlight ? 'text-brand-blue' : 'text-brand-blue'} `}>{addon.name}</div>
                                    <div className={`text-xs ${highlight ? 'text-gray-600' : 'text-gray-600'} `}>{addon.price}</div>
                                    <p className={`text-xs mt-1 ${highlight ? 'text-gray-500' : 'text-gray-500'} `}>{addon.desc}</p>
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
            <section className="py-24 bg-gray-50 relative overflow-hidden" id="pricing">
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-brand-blue/5 blur-3xl rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-brand-accent/5 blur-3xl rounded-full transform -translate-x-1/2 translate-y-1/2"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold text-brand-blue mb-4">Simple, Transparent Pricing</h2>
                        <p className="text-gray-600 text-lg">
                            Choose the plan that fits your operation. All plans include core scheduling features.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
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
                                "1 Administrator user"
                            ]}
                            limits={[
                                "Max 10 jobs total",
                                "Max 2 operators",
                                "Trial length: 14 days",
                                "No exports or integrations"
                            ]}
                            buttonText="Start Free Trial"
                            buttonVariant="outline"
                        />

                        <PricingCard
                            highlight={true}
                            title="Administrator / Owner"
                            subtitle="Full Access / Scheduling & Control"
                            price="$365.00"
                            period="AUD + GST per user / year"
                            description="Intended for Business Owners, Operators, Chief Pilots, and Operations Managers."
                            features={[
                                "Unlimited jobs & scheduling rules",
                                "Full system control & user management",
                                "Client notifications & attachments",
                                "Cashflow forecasting & job value tracking",
                                "API & Calendar integrations",
                                "Export reports & compliance logs"
                            ]}
                            addOns={[
                                {
                                    name: "Operator / Contractor (Add-On)",
                                    price: "$182.50 AUD + GST per user / year",
                                    desc: "Limited Access / View & Execution Only. For contract pilots and crew members."
                                }
                            ]}
                            buttonText="Get Started"
                            buttonVariant="secondary"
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
