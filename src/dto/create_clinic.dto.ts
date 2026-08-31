/**
 * Data contract used to create a new clinic record.
 */

export interface CreateClinicDto {
    nit: string;
    name: string;
    responsiblePerson: string;
    city: string;
    address: string;
}
