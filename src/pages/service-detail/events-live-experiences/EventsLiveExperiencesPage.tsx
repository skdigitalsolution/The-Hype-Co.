import { ServiceDetailLayout } from '../components/ServiceDetailLayout';
import { EVENTS_LIVE_CONTENT } from './eventsLiveContent';
import { EventsProductionArt } from './EventsProductionArt';

/**
 * Lazy-loaded route module for `/services/events-live-experiences` (`SRV-01`).
 */
export function Component() {
  return (
    <ServiceDetailLayout
      config={EVENTS_LIVE_CONTENT}
      capabilitiesIllustration={<EventsProductionArt />}
    />
  );
}
