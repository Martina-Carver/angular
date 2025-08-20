import { Address } from "./address";

export class Company {

    id!: string;
    name!: string;
    type!: string;
    address!: Address;
    imageUrl!: string;
    isSelected?: boolean = false;

constructor() {
    this.id = '';
    this.name = '';
    this.type = '';
    this.address = new Address();
    this.imageUrl = "assets/img/logo.png";
    this.isSelected = this.isSelected;
}
}