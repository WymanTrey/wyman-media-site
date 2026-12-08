import React from 'react';

import { contractorServices, contractorAddOns } from '@/data/contractorServices';

const ContractorServices: React.FC = () => {
    return (
        <div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
                {contractorServices.map((service) => (
                    <div
                        key={service.title}
                        className="flex flex-col p-5 rounded-2xl glass glass-hover"
                    >
                        <div className="w-11 h-11 rounded-full bg-secondary/10 text-secondary flex items-center justify-center mb-3">
                            {service.icon}
                        </div>
                        <h3 className="text-base font-semibold mb-1.5">{service.title}</h3>
                        <p className="text-sm text-foreground-accent mb-3">{service.description}</p>
                        <p className="mt-auto text-sm font-medium text-secondary">{service.why}</p>
                    </div>
                ))}
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
                {contractorAddOns.map((addOn) => (
                    <div
                        key={addOn.title}
                        className="flex gap-4 p-5 rounded-2xl glass glass-hover ring-1 ring-[rgba(232,98,44,0.25)]"
                    >
                        <div className="w-11 h-11 shrink-0 rounded-full bg-gradient-to-br from-primary to-secondary text-white flex items-center justify-center shadow-md">
                            {addOn.icon}
                        </div>
                        <div className="flex-1">
                            <span className="inline-block bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-1.5">
                                Optional add-on
                            </span>
                            <h3 className="text-base font-semibold">{addOn.title}</h3>
                            <p className="text-sm text-foreground-accent mb-2">{addOn.description}</p>
                            <p className="text-sm font-medium text-primary">Ask us for pricing</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ContractorServices;
