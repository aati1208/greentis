import React from 'react';

export type ViewState = 'home' | 'services' | 'gallery' | 'contact';

export interface NavItem {
  id: ViewState;
  label: string;
  icon: React.ElementType;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface GalleryImage {
  id: number;
  url: string;
  caption: string;
}