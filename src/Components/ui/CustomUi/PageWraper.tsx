import { cn } from '@/lib/utils';


interface PageWraperProps {
    className?: string;
    title: string;
    description?: string;
    actions?: React.ReactNode;
    children: React.ReactNode;
}

const PageWraper: React.FC<PageWraperProps> = ({ className, title, description, actions, children }) => {
    return (
        <section className={cn("space-y-5 min-h-screen p-4 sm:p-6 xl:p-8", className)}>
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h1 className='text-2xl lg:text-3xl font-normal font-[Georgia,serif] text-foreground'>{title}</h1>
                    {
                        description &&
                        <p className='text-xs lg:text-sm text-secondbase-color mt-1'>{description}</p>
                    }
                </div>
                {actions && <div className="shrink-0">{actions}</div>}
            </div>
            {children}
        </section>
    );
};

export default PageWraper;
