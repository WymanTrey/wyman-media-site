import SectionTitle from "./SectionTitle";
import Logomark from "./Logomark";

interface Props {
    id: string;
    title: string;
    description: string;
}

const Section: React.FC<React.PropsWithChildren<Props>> = ({ id, title, description, children }: React.PropsWithChildren<Props>) => {
    return (
        <section id={id} className="py-8 lg:py-14">
            <Logomark className="w-6 h-6 mx-auto mb-4" />
            <SectionTitle>
                <h2 className="text-center mb-4">{title}</h2>
            </SectionTitle>
            <p className="mb-8 text-center">{description}</p>
            {children}
        </section>
    )
}

export default Section