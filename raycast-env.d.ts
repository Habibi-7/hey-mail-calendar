/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** hey CLI Path - Path to the hey binary. Run `which hey` in Terminal to find it. */
  "heyPath": string,
  /** Habits Calendar ID - Calendar ID for habits (personal calendar). Leave empty to auto-detect. */
  "habitsCalendarId"?: string
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `browse-mail` command */
  export type BrowseMail = ExtensionPreferences & {}
  /** Preferences accessible in the `compose-email` command */
  export type ComposeEmail = ExtensionPreferences & {}
  /** Preferences accessible in the `drafts` command */
  export type Drafts = ExtensionPreferences & {}
  /** Preferences accessible in the `calendar` command */
  export type Calendar = ExtensionPreferences & {}
  /** Preferences accessible in the `habits` command */
  export type Habits = ExtensionPreferences & {}
  /** Preferences accessible in the `check-auth` command */
  export type CheckAuth = ExtensionPreferences & {}
}

declare namespace Arguments {
  /** Arguments passed to the `browse-mail` command */
  export type BrowseMail = {}
  /** Arguments passed to the `compose-email` command */
  export type ComposeEmail = {}
  /** Arguments passed to the `drafts` command */
  export type Drafts = {}
  /** Arguments passed to the `calendar` command */
  export type Calendar = {}
  /** Arguments passed to the `habits` command */
  export type Habits = {}
  /** Arguments passed to the `check-auth` command */
  export type CheckAuth = {}
}

