interface ServiceScopeListProps {
  items: readonly string[];
  serviceTitle: string;
}

/**
 * Readable confirmed-scope capsule list adhering to >= 0.875rem legibility across 320px+ viewports.
 */
export function ServiceScopeList({ items, serviceTitle }: ServiceScopeListProps) {
  return (
    <ul className="services-scope-list" aria-label={`${serviceTitle} confirmed scope`}>
      {items.map((item) => (
        <li key={item} className="services-scope-pill">
          {item}
        </li>
      ))}
    </ul>
  );
}
