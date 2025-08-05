# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **bookrecorder** application built with Next.js 15.4.5, React 19, TypeScript, and Tailwind CSS v4. The project follows the modern Next.js App Router architecture.

## Essential Commands

- **Development**: `npm run dev` - Start development server on http://localhost:3000
- **Build**: `npm run build` - Create production build
- **Production**: `npm run start` - Start production server
- **Linting**: `npm run lint` - Run ESLint with Next.js TypeScript configuration

## Architecture

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS v4 (latest version)
- **Type System**: TypeScript with strict mode enabled
- **Fonts**: Geist Sans and Geist Mono from Google Fonts
- **Path Aliases**: `@/*` maps to project root

### Project Structure

- `app/` - Next.js App Router pages and layouts
  - `layout.tsx` - Root layout with font configuration
  - `page.tsx` - Home page component
  - `globals.css` - Global styles and Tailwind CSS imports
- TypeScript configuration uses bundler module resolution
- ESLint extends Next.js core web vitals and TypeScript rules

## Key Technical Details

- Uses React 19.1.0 with Next.js 15.4.5
- Tailwind CSS v4 configured via PostCSS
- TypeScript with strict mode and incremental compilation
- Font optimization with `next/font/google`
- Responsive design implemented throughout

## Convex Backend Setup

- **Database**: Convex real-time database with TypeScript schema
- **Functions**: Located in `convex/` directory
- **Client Integration**: ConvexClientProvider wraps the app in `layout.tsx`
- **Environment**: `NEXT_PUBLIC_CONVEX_URL` required in `.env.local`
- **Schema**: Books table with title, author, status, rating, and metadata fields

### Initial Setup Commands
- `npx convex dev` - Start development server and login
- ConvexMCP integration available for testing and data management