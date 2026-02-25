
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

import { useTranslation } from 'react-i18next';

export const Footer = () => {
    const { t } = useTranslation();
    return (
        <footer className="bg-gray-50 text-gray-600 pt-16 pb-8 border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <img
                            src="/images/logo.png"
                            alt="CropGun"
                            className="h-12 w-auto mb-6"
                        />
                        <p className="text-gray-500 text-sm leading-relaxed">
                            {t('footer.tagline')}
                        </p>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold mb-4 text-brand-blue">{t('footer.platform')}</h3>
                        <ul className="space-y-3 text-gray-600">
                            <li><a href="#" className="hover:text-brand-accent transition-colors">{t('footer.links.features')}</a></li>
                            <li><a href="#" className="hover:text-brand-accent transition-colors">{t('footer.links.integrations')}</a></li>
                            <li><a href="#" className="hover:text-brand-accent transition-colors">{t('footer.links.pricing')}</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold mb-4 text-brand-blue">{t('footer.company')}</h3>
                        <ul className="space-y-3 text-gray-600">
                            <li><a href="#" className="hover:text-brand-accent transition-colors">{t('footer.links.about')}</a></li>
                            <li><a href="#" className="hover:text-brand-accent transition-colors">{t('footer.links.careers')}</a></li>
                            <li><a href="#" className="hover:text-brand-accent transition-colors">{t('footer.links.contact')}</a></li>
                            <li><a href="#" className="hover:text-brand-accent transition-colors">{t('footer.links.press')}</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold mb-4 text-brand-blue">{t('footer.connect')}</h3>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-brand-blue transition-colors"><FaTwitter size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-brand-blue transition-colors"><FaFacebook size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-brand-blue transition-colors"><FaInstagram size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-brand-blue transition-colors"><FaLinkedin size={20} /></a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>{t('footer.copyright', { year: new Date().getFullYear() })}</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-brand-blue">{t('footer.links.privacy')}</a>
                        <a href="#" className="hover:text-brand-blue">{t('footer.links.terms')}</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
