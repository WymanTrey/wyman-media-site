import { BsFillCheckCircleFill } from "react-icons/bs";

import { IPackagePricing } from "@/types";

interface Props {
    tier: IPackagePricing;
}

const ContractorPricingColumn: React.FC<Props> = ({ tier }: Props) => {
    const { name, monthly, features, addOns } = tier;

    return (
        <div className="w-full mx-auto bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-lg">
            <div className="h-2 w-full bg-gradient-to-r from-primary to-secondary" />
            <div className="p-6 border-b border-gray-200">
                <h3 className="text-2xl font-semibold mb-4">{name}</h3>
                <p className="text-3xl md:text-4xl font-bold mb-1">
                    <span className="text-secondary">${monthly}</span>
                    <span className="text-lg font-normal text-gray-600">/mo</span>
                </p>
                <p className="text-base font-semibold mb-6 text-foreground-accent">
                    No setup fee. No contract.
                </p>
                <button className="w-full py-3 px-4 rounded-full transition-all duration-200 font-semibold hover:scale-105 bg-primary hover:bg-primary-accent text-white shadow-lg shadow-primary/30">
                    Get Started
                </button>
            </div>
            <div className="p-6 mt-1">
                <p className="font-bold mb-0 uppercase tracking-wide text-sm">What&apos;s Included</p>
                <p className="text-foreground-accent mb-5">Cancel any time.</p>
                <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2 mb-8">
                    {features.map((feature, index) => (
                        <li key={index} className="flex items-center">
                            <BsFillCheckCircleFill className="h-5 w-5 text-secondary mr-2 shrink-0" />
                            <span className="text-foreground-accent">{feature}</span>
                        </li>
                    ))}
                </ul>
                {addOns && addOns.length > 0 && (
                    <div className="border-t border-dashed border-gray-300 pt-5">
                        <p className="font-bold mb-3 uppercase tracking-wide text-sm">Optional Add-On</p>
                        <ul className="space-y-3">
                            {addOns.map((addOn, index) => (
                                <li key={index} className="flex items-center">
                                    <span className="h-5 w-5 mr-2 shrink-0 rounded-full border-2 border-primary text-primary text-xs font-bold flex items-center justify-center">+</span>
                                    <span className="text-foreground-accent">{addOn}: ask for pricing</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    )
}

export default ContractorPricingColumn
