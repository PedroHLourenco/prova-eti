export type Destination = {
  id: number;
  name: string;
};

export type Trip = {
  id: number;
  name: string;
  startDate: string;
  endDate: string;
  price: string;
  destinations: Destination[];
};

export type CreateTripDto = {
  name: string;
  startDate: string;
  endDate: string;
  price: number;
  destinations?: { name: string }[];
};

export type UpdateTripDto = Partial<CreateTripDto>;
