import { Product } from '../types';

export type CatalogStackParamList = {
  Home: undefined;
  Detail: { item: Product };
};

export type RootTabParamList = {
  CatalogTab: undefined;
  About: undefined;
};