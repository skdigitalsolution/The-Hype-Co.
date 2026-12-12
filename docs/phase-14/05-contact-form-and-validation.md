# Contact form and validation

The right column contains full name, email address, optional phone, interested service and project brief. The service menu reads all eight canonical IDs and labels and adds Other / Not Sure. The layout stacks on a phone. Labels stay visible and input types communicate autocomplete intent.

| Field | Rule |
| --- | --- |
| Full name | Required after trimming. Up to 120 characters with no character whitelist. |
| Email address | Required. A simple address format check and a 254-character limit. |
| Phone | Optional. An optional leading plus, common separators and 7–15 digits, up to 40 characters. |
| Interested service | Required. An ID from the canonical registry or Other / Not Sure. |
| Project brief | Required after trimming, up to 2,000 characters. |

Validation runs on the prepare action. Invalid fields expose aria-invalid, their associated descriptions and initial focus on the first invalid control. Native maxLength constraints are backed by typed validation. These client checks are a usability boundary for the local draft.
