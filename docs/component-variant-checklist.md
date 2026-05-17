# Component and Variant Checklist

Source: `design/design-system.html`
Last updated: 2026-05-17

Status guide:

- `Done`: already implemented in `packages/ui/src/components/ui`
- `In Progress`: currently being implemented, but not fully done yet
- `Todo`: not implemented yet

## Base Components

| Status | Component          | Variants in Design                                                                                                               |
| ------ | ------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| Done   | Button             | Primary, Blue, Secondary, Ghost, Outline Orange, Outline Blue, Destructive, Small, Large, Icon, Icon Orange, Icon Blue, Disabled |
| Done   | Badge              | Orange, Blue, Success, Warning, Danger, Neutral                                                                                  |
| Done   | Input / Field      | Default, With Icon, Success, Error, Select, Textarea                                                                             |
| Done   | Input OTP          | Filled, Empty, Grouped OTP                                                                                                       |
| Done   | Avatar             | XL, LG, MD, SM, Orange, Blue, Green, Round, Group Stack                                                                          |
| Done   | Switch             | Off, On (Orange), On (Blue)                                                                                                      |
| Done   | Checkbox           | Checked, Unchecked, Disabled                                                                                                     |
| Done   | Radio Group        | Selected, Unselected                                                                                                             |
| Done   | Slider             | Default, Dynamic Value                                                                                                           |
| Done   | Progress           | Orange, Blue, Warning                                                                                                            |
| Done   | Card               | Default Card, Shadow Card                                                                                                        |
| Done   | Alert              | Orange, Success, Warning, Danger, Info                                                                                           |
| Done   | Tooltip            | Dark(Default), Orange, Blue                                                                                                      |
| Done   | Navigation Menu    | Active, Default                                                                                                                  |
| Done   | Sidebar Navigation | Active, Default, Badge                                                                                                           |

## Extended Components

| Status | Component              | Variants in Design                       |
| ------ | ---------------------- | ---------------------------------------- |
| Todo   | Tabs                   | Default Active, Inactive                 |
| Todo   | Content Switcher       | Active, Inactive                         |
| Todo   | Accordion              | Open, Closed                             |
| Todo   | Collapsible            | Open, Closed                             |
| Todo   | Breadcrumb             | Default Item, Current Item               |
| Todo   | Step Indicator         | Done, Active, Pending                    |
| Todo   | Pagination             | Default, Active, Disabled, Ellipsis      |
| Todo   | Kbd                    | Single Key, Key Combo                    |
| Todo   | Dropdown Menu          | Default Item, Danger Item, Separator     |
| Todo   | Context Menu           | Default Item, Shortcut Item, Danger Item |
| Todo   | Command                | Selected Item, Default Item, Group Label |
| Todo   | Combobox               | Selected Item, Default Item              |
| Todo   | Separator              | Horizontal, Labeled, Vertical            |
| Todo   | Spinner                | Small, Medium, Large, Blue               |
| Todo   | Skeleton               | Avatar Line, Text Line, Block            |
| Todo   | Date Picker / Calendar | Other Month, In Range, Today, Selected   |
| Todo   | File Upload (Dropzone) | Idle Dropzone, Hover Dropzone, File Chip |
| Todo   | Sonner (Toast)         | Orange, Success, Error                   |
| Todo   | Empty State            | Icon + Title + Description + CTA         |

## Overlays and Navigation Components

| Status | Component          | Variants in Design                      |
| ------ | ------------------ | --------------------------------------- |
| Todo   | Dialog             | Default Confirmation                    |
| Todo   | Alert Dialog       | Warning Style, Destructive Decision     |
| Todo   | Sheet (Side Panel) | Right Panel                             |
| Todo   | Popover            | Form Popover                            |
| Todo   | Hover Card         | Device Summary Card                     |
| Todo   | Menubar            | Active, Default                         |
| Todo   | Aspect Ratio       | 16:9                                    |
| Todo   | Scroll Area        | Custom Scrollbar                        |
| Todo   | Resizable Panels   | Two Pane + Handle                       |
| Todo   | Carousel           | Slide + Left/Right Nav                  |
| Todo   | Chip / Tag         | Default, Active, Active Blue, Removable |

## Composite Blocks

| Status | Component                  | Variants in Design                                         |
| ------ | -------------------------- | ---------------------------------------------------------- |
| Todo   | KPI Cards                  | Orange Theme, Blue Theme, Delta Up, Delta Down, Delta Flat |
| Todo   | Data Stat Block            | Header + Status Badge + Stat Rows                          |
| Todo   | Search Bar (Command Style) | Basic, Kbd Hint                                            |
| Todo   | User Profile Card          | Metrics + Role Badges                                      |
| Todo   | Notification Panel         | Unread Dot, Read Dot, Blue Dot                             |
| Todo   | Data Table                 | Hover Row, Status Badge, Action Buttons                    |

## Charts

| Status | Component  | Variants in Design                         |
| ------ | ---------- | ------------------------------------------ |
| Todo   | Chart Card | Area, Bar, Donut, Line, Radar, Stacked Bar |

## Summary

- Done: all Base Components are implemented and covered in Storybook
- Todo: Extended, Overlays and Navigation, Composite Blocks, and Charts sections

Use this file as the single progress checklist during implementation.
