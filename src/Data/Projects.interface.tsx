import type { Comments } from './Comments.interface';
import type { Versions } from './Versions.interface';


export interface Projects {
  Id : number;
  Title : string;
  Description : string;
  CreatedDate : Date;
  ModifiedDate : Date;
  KeyWords : string[];
  Comments? : Comments[];
  Versions? : Versions[];
}