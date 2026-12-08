import Image from 'next/image';

import { businessDetails } from '@/data/legal';

// Compact founder card, shown inside the hero so visitors see who they're dealing with right away.
const MeetTrey: React.FC = () => {
    return (
        <div id="about" className="mt-8 mx-auto max-w-xl flex items-center gap-4 text-left p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm">
            <Image
                src="/images/trey-wyman.jpg"
                alt="Trey Wyman, founder of Wyman Media"
                width={134}
                height={190}
                priority
                className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-full object-cover object-top border-2 border-white/40"
            />
            <p className="text-sm text-white/85 leading-snug">
                <span className="block font-semibold text-white">Hey, I&apos;m Trey, founder of Wyman Media.</span>
                Grand Forks local. You get one guy who picks up the phone, not a big agency.{' '}
                <span className="whitespace-nowrap font-semibold text-white">{businessDetails.phone}</span>
            </p>
        </div>
    );
};

export default MeetTrey;
