import { EventEmitter, Injectable } from '@angular/core';
import { Project } from '../models/project';
import { Company } from '../models/company';
import { Employee } from '../models/employee';

@Injectable({
  providedIn: 'root'
})
export class SharingDataService {

  private instanceId = Math.random();

  //Login
  private _handlerLoginEventEmitter = new EventEmitter();

  //Employee
  private _saveEmployeeEventEmitter: EventEmitter<Employee> = new EventEmitter();
  private _updateEmployeeEventEmitter: EventEmitter<Employee> = new EventEmitter();
  private _openEventEmitter = new EventEmitter();
  private _sortEmployeesEventEmitter = new EventEmitter();
  private _selectedEmployeeEventEmitter = new EventEmitter();
  private _deleteEmployeeEventEmitter = new EventEmitter();
  private _deleteAllSelectedEventEmitter = new EventEmitter();
  private _pageEmployeesEventEmitter = new EventEmitter();
  private _errorsEmployeesFormEventemitter = new EventEmitter();


  //Company
  private _newCompanyEventEmitter: EventEmitter<Company> = new EventEmitter();
  private _idCompanyEventEmitter = new EventEmitter<string>();
  private _findCompanyByIdEventEmitter = new EventEmitter<string>();
  private _selectCompanyEventEmitter = new EventEmitter();
  private _errorsCompanyFormEventEmitter = new EventEmitter();
  private _pageCompaniesEventEmitter = new EventEmitter();
  private _sortCompaniesEventEmitter = new EventEmitter();
  private _selectedCompanyEventEmitter = new EventEmitter();
  //private _openEventEmitter = new EventEmitter();

  //Project
  private _newProjectEventEmitter: EventEmitter<Project> = new EventEmitter<Project>();
  private _id_projectEventEmitter = new EventEmitter<string>();
  private _findProjectById_projectEventEmitter = new EventEmitter();
  private _selectedProjectEventEmitter = new EventEmitter();
  private _pageProjectEventEmitter = new EventEmitter();

  constructor() { }

  //Login
  get handlerLoginEventEmitter(){
    return this._handlerLoginEventEmitter;
  }

  //Employees
  get saveEmployeeEventEmitter(){
    return this._saveEmployeeEventEmitter
  }
  get updateEmployeeEventEmitter(){
    return this._updateEmployeeEventEmitter
  }
  get openEventEmitter(){
    return this._openEventEmitter
  }
  get sortEmployeesEventEmitter(){
    return this._sortEmployeesEventEmitter
  }
  get selectedEmployeeEventEmitter(){
    return this._selectedEmployeeEventEmitter
  }
  get deleteEmployeeEventEmitter(){
    return this._deleteEmployeeEventEmitter
  }
  get deleteAllSelectedEventEmitter(){
    return this._deleteAllSelectedEventEmitter
  }
  get pageEmployeesEventEmitter() {
    return this._pageEmployeesEventEmitter;
  }

  get errorsEmployeesFormEventemitter(){
    return this._errorsEmployeesFormEventemitter
  }


  //Companies
  /*get openEventEmitter() {
    return this._openEventEmitter;
  }*/
  get selectedCompanyEventEmitter() {
    return this._selectedCompanyEventEmitter;
  }
  get sortCompaniesEventEmitter() {
    return this._sortCompaniesEventEmitter;
  }
  get pageCompaniesEventEmitter() {
    return this._pageCompaniesEventEmitter;
  }
  get errorsCompanyFormEventEmitter() {
    return this._errorsCompanyFormEventEmitter;
  }
  get selectCompanyEventEmitter() {
    return this._selectCompanyEventEmitter;
  }
  get findCompanyByIdEventEmitter() {
    return this._findCompanyByIdEventEmitter
  }
  get newCompanyEventEmitter(): EventEmitter<Company> {
    return this._newCompanyEventEmitter;
  }
  get idCompanyEventEmitter(): EventEmitter<string> {
    return this._idCompanyEventEmitter;
  }

  //Projects
  get pageProjectEventEmitter() {
    return this._pageProjectEventEmitter;
  }
  get selectedProjectEventEmitter() {
    return this._selectedProjectEventEmitter;
  }
  get findProjectById_projectEventEmitter() {
    return this._findProjectById_projectEventEmitter;
  }
  get newProjectEventEmitter(): EventEmitter<Project> {
    return this._newProjectEventEmitter;
  }
  get id_projectEventEmitter(): EventEmitter<string> {
    console.log('Número de observadores:', this._id_projectEventEmitter.observers.length); // Depuración
    return this._id_projectEventEmitter;
  }
}

