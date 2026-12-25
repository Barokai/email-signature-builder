# URL Parameters for Email Signature Builder

The Email Signature Builder now supports URL parameters to directly load specific layouts and templates.

## Supported Parameters

### `layout` Parameter

Load a specific layout directly via URL:

- `?layout=classic` - Classic layout with logo on the left
- `?layout=modern` - Modern layout with logo on top
- `?layout=minimal` - Clean minimal layout
- `?layout=card` - Professional card-style layout
- `?layout=professional` - Alias for card layout
- `?layout=custom` - Custom layout editor

**Examples:**

```url
https://barokai.github.io/email-signature-builder/?layout=modern
https://barokai.github.io/email-signature-builder/?layout=professional
https://barokai.github.io/email-signature-builder/?layout=custom
```

### `template` Parameter (for Custom Layout)

When using `layout=custom`, you can also specify a template by ID:

- `?layout=custom&template=simple` - Load simple template
- `?layout=custom&template=corporate` - Load corporate template
- `?layout=custom&template=creative` - Load creative template
- `?layout=custom&template=maximum-showcase` - Load maximum showcase template

**Template IDs available:**

- `simple` - Simple Template
- `corporate` - Corporate Template
- `creative` - Creative Template
- `maximum-showcase` - Maximum Showcase Template

**Examples:**

```url
https://barokai.github.io/email-signature-builder/?layout=custom&template=simple
https://barokai.github.io/email-signature-builder/?layout=custom&template=corporate
```

## Shared Settings (URL Fragment)

The share button also adds the look of the signature after `#`: color set, background, colors, fonts, prefixes and the
prefix, single line and logo switches. It contains no texts, no logo URL and no disclaimers. The part after `#` is not
sent to the server. Opening such a link asks before anything is applied; invalid values are ignored.

## Share Feature

Use the "🔗 Share Layout" button in the preview section to generate shareable URLs that include the current layout and
template configuration.

## Template Tags

Templates now display their tags in the template information panel when loaded. Tags help categorize templates by style
and use case (e.g., "professional", "corporate", "table").

## Behavior Notes

- URL parameters override saved settings for layout/template; all other saved fields stay as they are
- The layout/template from URL will be auto-saved to user's browser storage
- A `template` link replaces the content of the custom template editor; save own templates by name to keep them
- Invalid parameters will show a console warning and be ignored
- If a specified template is not found, the custom layout editor will be shown instead
- When no URL parameters are provided, saved user settings are loaded normally
- Template loading waits up to 1 second for the template manager to initialize
