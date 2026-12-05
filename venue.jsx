import React from "react";

export const venue = {
  address: "",
  phone: "",
  hours: "",
  mapsEmbedUrl: "",
  socialProfiles: [], // Add objects with a label and official profile URL.
};

export function VenueDetails() {
  return (
    <dl className="venue-details">
      <dt>Location</dt>
      <dd>{venue.address || "Address pending"}</dd>
      <dt>Opening hours</dt>
      <dd>{venue.hours || "Hours pending"}</dd>
      <dt>Phone</dt>
      <dd>
        {venue.phone ? (
          <a href={"tel:" + venue.phone}>{venue.phone}</a>
        ) : (
          "Number pending"
        )}
      </dd>
      <dt>Social</dt>
      <dd>
        {venue.socialProfiles.length
          ? venue.socialProfiles.map(({ label, url }) => (
              <a href={url} key={url}>
                {label}
              </a>
            ))
          : "Profiles pending"}
      </dd>
    </dl>
  );
}
