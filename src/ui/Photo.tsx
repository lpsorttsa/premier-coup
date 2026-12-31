import { photo } from './photos.ts';

export const Photo = ({ id }: { id: string }) => (
  <span class="photo"><img src={photo(id)} alt="" width={576} height={576} decoding="sync" draggable={false} /></span>
);
