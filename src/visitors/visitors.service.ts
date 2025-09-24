import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Visitor, VisitorDocument } from './schemas/visitor.schema';
import { CreateVisitorDto } from './dto/create-visitor.dto';
import { QueryVisitorDto } from './dto/query-visitor.dto';

@Injectable()
export class VisitorsService {
  constructor(
    @InjectModel(Visitor.name) private visitorModel: Model<VisitorDocument>,
  ) { }

  async create(createVisitorDto: CreateVisitorDto): Promise<Visitor> {
    const createdVisitor = new this.visitorModel(createVisitorDto);
    return await createdVisitor.save();
  }

  async findAll(queryDto: QueryVisitorDto) {
    const {
      page = '1',
      limit = '10',
      phoneNumber,
      vehicleNumber,
      flatNumber,
      purpose,
      dateFrom,
      dateTo,
    } = queryDto;

    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    // Build filter object
    const filter: any = {};

    if (phoneNumber) {
      filter.phoneNumber = { $regex: phoneNumber, $options: 'i' };
    }

    if (vehicleNumber) {
      filter.vehicleNumber = { $regex: vehicleNumber, $options: 'i' };
    }

    if (flatNumber) {
      filter.flatNumber = { $regex: flatNumber, $options: 'i' };
    }

    if (purpose) {
      filter.purpose = { $regex: purpose, $options: 'i' };
    }

    if (dateFrom || dateTo) {
      filter.createdAt = {};
      if (dateFrom) {
        filter.createdAt.$gte = new Date(dateFrom);
      }
      if (dateTo) {
        const endDate = new Date(dateTo);
        endDate.setHours(23, 59, 59, 999);
        filter.createdAt.$lte = endDate;
      }
    }

    // Execute queries
    const [visitors, total] = await Promise.all([
      this.visitorModel
        .find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNum)
        .exec(),
      this.visitorModel.countDocuments(filter).exec(),
    ]);

    const totalPages = Math.ceil(total / limitNum);

    return {
      visitors,
      total,
      page: pageNum,
      totalPages,
    };
  }

  async findOne(id: string): Promise<Visitor> {
    return await this.visitorModel.findById(id).exec();
  }
}