# Publishing

The publishing process if governed via a **runsheet**.  It's effectively a
checklists to walk you through creating a RagChew edition, and gives you the
confidence that nothing is missed or forgotten.  It also allows several people
to work on the same edition.

:::danger

**The runsheet is not a nice-to-have**  It is the means by which we standardise
the way we publish, and simplifies multi-editor workflows.  Please ensure you
use it.

:::

## Content
RagChew content comes from user submitted reports and emails to
[cqqrs.ragchew.editor@gmail.com](mailto:cqqrs.ragchew.editor@gmail.com).

When adding email content, login to the email account and work your way through
the emails.  Once an item has been processed, archive the email so that only
items awaiting processing remain in the inbox.

:::note

Contact Lance or Mark for the login details.  Don't distribute the details
further.  If someone else needs access, refer them to Lance or Mark.

:::

## The RunSheet
There should always be an active runsheet found on the [Ragchew
repo](https://github.com/CQQRS/Ragchew/issues).  If not, someone was naughty! 

:::note

If you don't have access to the repository, contact Lance or Mark.

:::

The headings below provide additional detail to many of the runsheet's sections.

### Mailchimp Edition

#### [ ] Create new mailchimp edition
New email editions should be generated from the `RagChew ACTIVE` template in
MailChimp.

:::note

If you don't have access to the CQQRS MailChimp account, contact Mark.

:::

### Sub-Editor Contributions

#### [ ] Welcome to new members

If there are any new members, Mark will email a welcome blurb.  If there are no
new members, this section should be removed from the newsletter.

#### [ ] Post Moresum Report

Richard will email the report in a common format which matches the template each
week.  
It should just be a matter of copying and pasting two sections:
- The participants
- The comments

Note that the comments will need to have paragraph breaks re-inserted.

#### [ ] Venus and Mars

Jordan generally sends his cartoons through ahead of time, which are added to a
GitHub issue.  Copy the cartoon for the current edition.  
[2026](https://github.com/CQQRS/Ragchew/issues/37),
[2027](https://github.com/CQQRS/Ragchew/issues/41)

### Features
Features are generally longer articles.  Sometimes someone will provide an
article pre-formatter as a feature item.  Other times an email contribution may
be presented as a feature.  As a general rule, if there is more than a paragraph
or two, and more than two images have been provided, it can probably be treated
as a feature.  Use your discretion.

See these [instructions for adding a new item to this
section](./encapsulatingColumn.md). 

:::info

**Upon Completion**  
When each item is completed, [add it to the runsheet](./editRunsheet.md) under
this heading as a new bullet point.  Keep it short and descriptive as it will be
used for the newsletter index.

Also add the contributor's callsign to the bottom the the runsheet so that
they're acknowledged as a contributor.

:::

### Other News
Also known as '*Letters to the editor*'.  These are short form, more often
without any images.  Some considerations for guidance:
- The author should not be surprised to see their correspondence published.  If
unsure, check before publishing.
- Where a correspondent is expressing a difference of opinion, ensure they're
addressing the issue, not the person.  A friendly email asking them to re-word
their submission is nearly always well received.  No-one should feel attacked.
- It should not be used to promote an event or program.  Use *Notices* instead.

See these [instructions for adding a new item to this
section](./encapsulatingColumn.md). 

:::info

**Upon Completion**  
When each item is completed, [add it to the runsheet](./editRunsheet.md) under
this heading as a new bullet point.  Keep it short and descriptive as it will be
used for the newsletter index.

Also add the contributor's callsign to the bottom the the runsheet so that
they're acknowledged as a contributor.

:::

### Notices
This is where any correspondence promoting an event or non-CQQRS activity should
be added.
- Notices should only be in a single edition.  There needs to be a very good
reason to run over multiple editions.  Stale content will cause readers to
ignore sections of the newsletter.
- All notices need to identify who supplied the material.
- Notices should have some relevance to CW.  We aren't the publishing centre for
all amateur radio related content.  Use your discretion.
- There is an ever increasing number of vibe-coded garbage apps seeking
promotion.  Unless the author is part of our community they are treated as spam.
If a **member** writes a feature article about an app and how it benefits them,
that's fine. 

See these [instructions for adding a new item to this
section](./encapsulatingColumn.md). 

:::info

**Upon Completion**  
When each item is completed, [add it to the runsheet](./editRunsheet.md) under
this heading as a new bullet point.  Keep it short and descriptive as it will be
used for the newsletter index.

Also add the contributor's callsign to the bottom the the runsheet so that
they're acknowledged as a contributor.

:::

### CW Activities
This section contains details of regular CW activities.  Upcoming contests or
events may also be added to run over multiple editions.
- Check the previous edition to see if any non-template events need to be
  included. i.e. an upcoming contest.


### Reports
All reports are automatically generated from member submissions, but need to be
manually inserted into the MailChimp editor.  To generate the report components,
follow the **[Publishing](/publishing/) -> Report Generation** link.

1.  Add anyone who has contributed content in this edition, found at the bottom
of the runsheet, to the *Additional contributors* input.
2.  Verify the edition is correct
3.  Run the generation by clicking the **Submit** button.  This may be run
    multiple times without side effects.

This will generate the following sections:
- **Summary**: listing participation stats.
- **Contributors**: listing a combined list of those who provided content via
   email, along with those who submitted reports.
- **Table Code**: The code to be inserted into MailChimp to display the table.
- **Soapbox Code**: The code to be inserted into MailChimp to display the
  soapbox.
- **Preview: Table**: A preview of the generated table.
- **Preview: Soapbox**: A preview of the soapbox.

#### [ ] Check avatars
If a new member has submitted a report, they may not have an avatar.  
Scroll down to the `Preview: Soapbox` section of the Report Gen tool and check
that each reporter has a valid avatar.  

If it shows a broken link or a placeholder, find a suitable image from QRZ.com,
supplied image, or an image of a landmark in their home town (ensure Creative
Commons license).

Use the [Update Member Avatar](/publishing/updateAvatar/) tool to set their
avatar.

#### [ ] Contributors
The *contributors* total and stations should be copied to the contributors
section just below the banner image.

#### [ ] Summary
The *summary* numbers should be copied to the stats section just above the
report table.

#### [ ] Reverse Log
1.  Copy the code from the **Table** textarea.
2.  Select the `REVERSE_LOG_HERE` element in the MailChimp editor, and replace
the contents with the copied code.

#### [ ] Soapbox
1.  Copy the code from the **Soapbox** textarea.
2.  Select the `SOAPBOX_HERE` element in the MailChimp editor, and replace the
contents with the copied code.

:::warning

If a contributor has submitted content unsuitable for police society you can
either edit the generated HTML, or you may re-enter their report on the [report
submission page](/report-form/?override) (use this link to override the
submission window).

Images will remain attached to the report. If in the unlikely event you need to
remove submitted images, either edit the HTML or uploaded new images to replace
those supplied.

Editing user submissions should only be triggered by exceptional circumstances.
It is not encouraged and should be considered only with great circumspection.

:::

### Post Publishing

#### [ ] Close this edition's runsheet
At the bottom of the runsheet's issue, click the `Close issue` button.

#### [ ] Create next edition's runsheet
To create a new runsheet, follow [these instructions](createRunsheet.md).  
