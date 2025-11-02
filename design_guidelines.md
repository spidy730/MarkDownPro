# Markdown Editor Design Guidelines

## Design Approach

**Selected Approach**: Design System (Productivity Tool Pattern)
**Primary References**: VS Code, GitHub Codespace, Notion, Linear
**Justification**: This is a utility-focused productivity tool where efficiency, learnability, and functionality are paramount. The interface should minimize distractions and maximize workspace.

## Core Design Principles

1. **Distraction-Free Workspace**: Maximize content area, minimize chrome
2. **Clarity & Readability**: Optimized typography for extended editing sessions
3. **Instant Feedback**: Real-time preview updates with minimal latency
4. **Power User Friendly**: Keyboard shortcuts, efficient workflows

## Typography System

### Editor & Code Areas
- **Primary Font**: 'JetBrains Mono', 'Fira Code', or 'Monaco' (monospace) via Google Fonts
- **Editor Text**: 14px (0.875rem), line-height 1.6, weight 400
- **Suggestion Text**: 13px, opacity 0.6, italic weight 400

### Preview & UI
- **Headings Font**: 'Inter' or 'DM Sans' (sans-serif) via Google Fonts
- **Body Font**: 'Inter' or system-ui for UI elements
- **H1**: 2rem (32px), weight 700, line-height 1.2
- **H2**: 1.5rem (24px), weight 600, line-height 1.3
- **H3**: 1.25rem (20px), weight 600, line-height 1.4
- **Body**: 1rem (16px), weight 400, line-height 1.6
- **UI Labels**: 0.875rem (14px), weight 500

## Layout System

**Spacing Units**: Use Tailwind units of **2, 4, 6, 8, 12, 16** (e.g., p-4, gap-6, m-8)

### Application Structure
- **Header Bar**: Fixed height (h-14), contains toolbar and actions
- **Main Workspace**: Flex-1 split-pane layout (50/50 default, user-resizable)
- **Side Panels**: Slide-out panels for CSS editor (w-80 to w-96)
- **Resizable Divider**: 1px width, draggable with 8px hit area

### Panel Configuration
- **Editor Pane**: Minimum 300px width, padding p-6
- **Preview Pane**: Minimum 300px width, padding p-8 for comfortable reading
- **Custom CSS Panel**: Overlay/drawer style, 320-384px width, slide from right

## Component Library

### Header Toolbar
- **Container**: Full-width, border-bottom, padding px-4 py-3
- **Left Section**: Logo/title (text-lg font-semibold)
- **Center Section**: Mode indicators (Edit/Preview/Split)
- **Right Section**: Action buttons (Export PDF, Custom CSS toggle, Settings)
- **Button Spacing**: gap-2 between buttons

### Editor Component
- **Syntax Highlighting**: Subtle gray shades for markdown syntax
- **Line Numbers**: Optional, 40px gutter width, right-aligned text
- **Autosuggestion**: Inline ghost text (opacity 0.4-0.5), Tab hint indicator
- **Active Line**: Subtle highlight, slight opacity background
- **Cursor**: 2px width, blinking animation (1s interval)

### Preview Pane
- **Container**: Max-width constraint (max-w-3xl) centered with padding
- **Code Blocks**: Background treatment, padding p-4, rounded corners (rounded-md)
- **Tables**: Full-width, bordered cells, alternating row treatment
- **Images**: Max-width 100%, height auto, rounded corners (rounded-lg)
- **Blockquotes**: Left border (border-l-4), padding-left pl-4, italic text

### Modal/Overlay Components
- **PDF Export Dialog**: Centered modal, width w-96, padding p-6
  - Preview thumbnail (aspect-ratio preview)
  - Options checkboxes (margins, page breaks, etc.)
  - Primary/Secondary action buttons
- **Custom CSS Editor**: Slide-out panel from right
  - Monaco-style code editor
  - Live preview toggle
  - Reset/Save buttons at bottom

### Button System
- **Primary**: Medium size (h-10 px-4), weight 500, rounded-md
- **Secondary**: Same sizing, outlined or ghost variant
- **Icon Buttons**: Square (w-10 h-10), centered icon, rounded-md
- **Icon Size**: 20px (w-5 h-5) within buttons
- **Button Gap**: gap-3 in button groups

### Form Controls
- **Toggle Switches**: iOS-style, 44px width, 24px height
- **Checkboxes**: 18px square, rounded-sm, centered checkmark
- **Input Fields**: h-10, px-3, border-1, rounded-md, focus ring

### Status Indicators
- **Word Count**: Small text (text-sm), subtle appearance in bottom-right
- **Save Status**: Inline indicator with icon, auto-hide after 2s
- **Export Progress**: Linear progress bar (h-1), smooth animation

## Interaction Patterns

### Split Pane Resizing
- **Divider**: Vertical line with hover state (w-1 hover:w-2)
- **Cursor**: col-resize on hover and drag
- **Drag Handle**: Center dot indicator (visible on hover)
- **Constraints**: Min 25% - Max 75% for each pane

### Autosuggestion Flow
- **Trigger**: As user types, after 200ms debounce
- **Display**: Inline ghost text at cursor position
- **Accept**: Tab key inserts suggestion
- **Dismiss**: ESC key or continue typing
- **Visual**: Subtle italic, reduced opacity (0.4-0.5)

### PDF Export Workflow
- Modal appears with preview and options
- Options include: Include table of contents, Page numbers, Custom margins
- Export button triggers download
- Progress indicator during generation
- Success message with file size

### Custom CSS Panel
- Slide animation (300ms ease-out)
- Live preview updates on editor change (500ms debounce)
- Syntax highlighting for CSS
- Reset button returns to default styles
- Changes persist in localStorage

## Animations

**Principle**: Minimal, purposeful motion only

- **Panel Transitions**: 300ms ease-in-out for slide-outs
- **Modal Fade**: 200ms fade-in
- **Button Hovers**: No transition (instant state change)
- **Cursor Blink**: 1000ms interval
- **Loading States**: Subtle pulse (2s duration)

## Accessibility Implementation

- **Keyboard Navigation**: Full app usable via keyboard
  - Tab navigation through all controls
  - Ctrl/Cmd+S for save
  - Ctrl/Cmd+P for PDF export
  - Ctrl/Cmd+K for CSS editor
- **Focus Indicators**: Consistent 2px focus ring on all interactive elements
- **Screen Reader**: Proper ARIA labels for all buttons and panels
- **Color Contrast**: Minimum 4.5:1 for all text
- **Resizable Text**: Support browser zoom up to 200%

## Responsive Behavior

- **Desktop (1024px+)**: Full split-pane layout
- **Tablet (768px-1023px)**: Tabbed interface (Edit/Preview toggle)
- **Mobile (<768px)**: Stacked layout with bottom toolbar for mode switching

This design creates a professional, efficient markdown editor that prioritizes functionality while maintaining visual polish and modern aesthetics.