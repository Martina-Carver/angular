import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Company } from '../models/company';
import { Address } from '../models/address';

@Injectable({
  providedIn: 'root'
})
export class CompanyService {

  private companies: Company[] = [];

  private url: string = 'http://localhost:8080/api/companies';

  constructor(private http: HttpClient) { }

  findAll(): Observable<Company[]> {
    return this.http.get<Company[]>(this.url);
  }

  findAllPageable(page: number): Observable<any> {
    return this.http.get<any[]>(`${this.url}/page/${page}`);
  }

  findById(id: string): Observable<Company> { 
    return this.http.get<Company>(`${this.url}/${id}`);
}

  create(company: Company): Observable<Company>{
    return this.http.post<Company>(this.url, company);
  }

  update(company: Company): Observable<Company> {
    return this.http.put<Company>(`${this.url}/${company.id}`, company);
}

  remove(id: string): Observable<void>{
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  
  // Método auxiliar para mapear objetos planos a instancias de Company
  private mapToCompany(item: any): Company {
    const company = new Company();
    company.id = item.id;
    company.name = item.name;
    company.type = item.type;
    company.address = this.mapToAddress(item.address); // Mapear el objeto address
    return company;
  }

  // Método auxiliar para mapear Address
  private mapToAddress(addressItem: any): Address {
    const address = new Address();
    address.id = addressItem.id;
    address.street = addressItem.street;
    address.city = addressItem.city;
    address.state = addressItem.state;
    address.country = addressItem.country;
    address.postalCode = addressItem.postalCode;
    return address;
  }
}
