import { useTranslation } from 'react-i18next';
import { FaCloudRain, FaDollarSign, FaChartLine, FaArrowRight, FaClipboardList } from 'react-icons/fa';
import { MdDashboard } from 'react-icons/md';
import { Button } from '../../components/common/Button';
import { Pricing } from '../../components/sections/Pricing';

const FeatureCard = ({ icon: Icon, title, description, className = "" }: { icon: any, title: string, description: string, className?: string }) => (
    <div className={`group bg-white p-8 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-500 relative overflow-hidden border border-gray-100 h-full ${className}`}>
        {/* Hover Gradient Border Effect */}
        <div className="absolute inset-0 border-2 border-transparent group-hover:border-brand-accent/50 rounded-2xl transition-colors duration-500 pointer-events-none"></div>

        <div className="w-14 h-14 bg-brand-blue/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-blue text-brand-blue group-hover:text-white transition-all duration-500 shadow-inner group-hover:shadow-lg group-hover:-translate-y-1">
            <Icon size={26} className="transition-transform duration-500 group-hover:scale-110" />
        </div>

        <h3 className="text-xl font-bold text-black mb-3 group-hover:translate-x-1 transition-transform duration-500">{title}</h3>
        <p className="text-gray-600 leading-relaxed text-sm group-hover:text-gray-900 transition-colors duration-500">{description}</p>
    </div>
);

export const ComingSoon = () => {
    const { t } = useTranslation();
    return (
        <div className="flex-1">
            {/* Hero Section */}
            <section className="relative bg-black overflow-hidden pt-32 pb-24 md:pt-48 md:pb-32">
                {/* Abstract Background Detail */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-blue opacity-20 blur-3xl transform translate-x-1/4 -translate-y-1/4 rounded-full"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto">
                        <div className="inline-flex items-center space-x-2 bg-brand-accent/20 border border-brand-accent/30 rounded-full px-4 py-1.5 mb-8">
                            <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse"></span>
                            <span className="text-brand-accent font-semibold text-sm tracking-wide uppercase">{t('comingSoon.badge')}</span>
                        </div>

                        <h1 className="text-3xl sm:text-5xl md:text-7xl font-extrabold text-white mb-8 tracking-tight leading-tight flex flex-col items-center gap-2">
                            <span className="[word-spacing:10px]">{t('comingSoon.title.p1')}</span>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-yellow-200">
                                {t('comingSoon.title.p2')}
                            </span>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-yellow-200 whitespace-nowrap">
                                {t('comingSoon.title.p3')}
                            </span>
                        </h1>

                        <p className="text-xl text-gray-300 mb-12 leading-relaxed">
                            {t('comingSoon.description')}
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Button size="lg" variant="secondary" className="w-full sm:w-auto min-w-[200px] flex items-center justify-center gap-2">
                                {t('comingSoon.cta')} <FaArrowRight />
                            </Button>
                        </div>
                        <p className="mt-6 text-sm text-gray-400">{t('comingSoon.waitlist')}</p>
                    </div>
                </div>
            </section>

            {/* Features Preview */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-black mb-4">{t('features.title')}</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            {t('features.description')}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
                        <FeatureCard
                            icon={FaCloudRain}
                            title={t('features.weatherAnalysis.title')}
                            description={t('features.weatherAnalysis.description')}
                            className="lg:col-span-2"
                        />
                        <FeatureCard
                            icon={MdDashboard}
                            title={t('features.smartScheduling.title')}
                            description={t('features.smartScheduling.description')}
                            className="lg:col-span-2"
                        />
                        <FeatureCard
                            icon={FaDollarSign}
                            title={t('features.financialTracking.title')}
                            description={t('features.financialTracking.description')}
                            className="lg:col-span-2"
                        />
                        <FeatureCard
                            icon={FaChartLine}
                            title={t('features.suitabilityMonitoring.title')}
                            description={t('features.suitabilityMonitoring.description')}
                            className="lg:col-span-2 lg:col-start-2"
                        />
                        <FeatureCard
                            icon={FaClipboardList}
                            title={t('features.reporting.title')}
                            description={t('features.reporting.description')}
                            className="lg:col-span-2"
                        />
                    </div>
                </div>
            </section>


            <Pricing />


        </div>
    );
};
