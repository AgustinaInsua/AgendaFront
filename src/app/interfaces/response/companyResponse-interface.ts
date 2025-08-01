import { PersonResponse } from "./personResponse-interface";


export interface CompanyResponse {
  id: number;
  name: string;
  industry?: string;
  createdAt: string; 
  contacts: PersonResponse[]; 
}