import { Briefcase, Code, ExternalLink, Globe } from 'lucide-react';

import { ListSection } from '@/components/ui/list';
import { author } from '@/data/site/author';

const LINKS = [
    { label: 'Website', href: author.links.website, icon: Globe },
    { label: 'GitHub', href: author.links.github, icon: Code },
    { label: 'LinkedIn', href: author.links.linkedin, icon: Briefcase },
] as const;

/** Links to the author's site and profiles, as list rows. */
export default function AuthorLinks() {
    return (
        <ListSection>
            {LINKS.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                    <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:bg-fill press flex min-h-11 items-center gap-3 px-4 py-2"
                    >
                        <Icon className="text-tint size-5" aria-hidden="true" />
                        <span className="text-body flex-1">{label}</span>
                        <ExternalLink
                            className="text-label-3 size-4"
                            aria-hidden="true"
                        />
                    </a>
                </li>
            ))}
        </ListSection>
    );
}
