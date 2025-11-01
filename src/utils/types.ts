export type Connection = {
  type: 'mysql' | 'postgres';
  host: string;
  port: string;
  username: string;
  password: string;
  database: string;
  synchronize: boolean;
};
