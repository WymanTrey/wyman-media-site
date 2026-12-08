import SectionTitle from "./SectionTitle"
import Logomark from "./Logomark"

import { contractorBenefits } from "@/data/contractorBenefits"

// Three benefit groups side by side (instead of three tall alternating rows) to keep the page short.
const ContractorBenefits: React.FC = () => {
    return (
        <div id="how-it-works" className="py-8 lg:py-14">
            <Logomark className="w-6 h-6 mx-auto mb-4" />
            <SectionTitle>
                <h2 className="text-center mb-4">We handle your reputation online.</h2>
            </SectionTitle>
            <p className="mb-8 text-center">One simple monthly price, no setup fee. We build it, run it, and keep it working while you&apos;re on the job.</p>
            <div className="grid gap-5 md:grid-cols-3">
                {contractorBenefits.map((benefit) => (
                    <div key={benefit.title} className="p-6 rounded-2xl border border-gray-100 bg-white shadow-sm">
                        <h3 className="text-lg font-semibold mb-1.5">{benefit.title}</h3>
                        <p className="text-sm text-foreground-accent mb-4">{benefit.description}</p>
                        <ul className="space-y-3">
                            {benefit.bullets.map((bullet) => (
                                <li key={bullet.title} className="flex gap-3">
                                    <span className="shrink-0 mt-0.5 text-secondary [&>svg]:w-5 [&>svg]:h-5">{bullet.icon}</span>
                                    <span className="text-sm">
                                        <span className="font-semibold">{bullet.title}.</span>{' '}
                                        <span className="text-foreground-accent">{bullet.description}</span>
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ContractorBenefits
