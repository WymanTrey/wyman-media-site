import Image from 'next/image';

import { businessDetails } from '@/data/legal';

const MeetTrey: React.FC = () => {
    return (
        <section id="about" className="py-10 lg:py-16">
            <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-8 p-8 rounded-3xl border border-gray-100 bg-white shadow-sm">
                <Image
                    src="/images/trey-wyman.jpg"
                    alt="Trey Wyman, founder of Wyman Media"
                    width={134}
                    height={190}
                    className="w-32 h-44 shrink-0 rounded-2xl object-cover object-top shadow-md"
                />
                <div className="text-center sm:text-left">
                    <span className="inline-block bg-secondary/10 text-secondary text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
                        Meet the founder
                    </span>
                    <h2 className="text-2xl md:text-3xl font-semibold mb-3">Hey, I&apos;m Trey.</h2>
                    <p className="text-foreground-accent mb-3">
                        I&apos;m a Grand Forks local who builds websites and lead systems for contractors. I started Wyman Media
                        because I kept seeing great contractors lose jobs to missed calls and thin Google reviews.
                    </p>
                    <p className="text-foreground-accent">
                        When you work with us, you get one local guy who picks up the phone, not a big agency.
                        Call or text me at <span className="font-semibold text-foreground">{businessDetails.phone}</span>.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default MeetTrey;
