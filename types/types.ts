export type User = {
  id: string;
  name: string;
};

export type LoginPayload={
  username: string;
  password: string;
  org_name: string;
}