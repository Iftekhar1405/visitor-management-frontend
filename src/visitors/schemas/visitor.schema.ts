import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type VisitorDocument = Visitor & Document;

@Schema({ timestamps: true })
export class Visitor {
  @Prop({ required: true })
  visitorName: string;

  @Prop({ required: true })
  phoneNumber: string;

  @Prop({ default: '' })
  vehicleNumber: string;

  @Prop({ required: true })
  purpose: string;

  @Prop({ required: true })
  flatNumber: string;

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const VisitorSchema = SchemaFactory.createForClass(Visitor);