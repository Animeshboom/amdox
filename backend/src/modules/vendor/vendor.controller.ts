import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { VendorService } from './vendor.service';
import { CreateVendorDto, UpdateVendorDto } from './dto/vendor.dto';

@ApiTags('Vendor Management')
@Controller('vendors')
export class VendorController {
  constructor(private readonly vendorService: VendorService) {}

  @Post()
  @ApiOperation({ summary: 'Register a new vendor' })
  async create(@Body() createVendorDto: CreateVendorDto) {
    const data = await this.vendorService.create(createVendorDto);
    return { message: 'Vendor registered successfully', data };
  }

  @Get()
  @ApiOperation({ summary: 'List all vendors' })
  async findAll(@Query() query: any) {
    const data = await this.vendorService.findAll(query);
    return { message: 'Vendors retrieved successfully', data };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get vendor details' })
  async findOne(@Param('id') id: string) {
    const data = await this.vendorService.findOne(id);
    return { message: 'Vendor details retrieved successfully', data };
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update vendor information' })
  async update(
    @Param('id') id: string,
    @Body() updateVendorDto: UpdateVendorDto,
  ) {
    const data = await this.vendorService.update(id, updateVendorDto);
    return { message: 'Vendor updated successfully', data };
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remove a vendor' })
  async remove(@Param('id') id: string) {
    await this.vendorService.remove(id);
    return { message: 'Vendor removed successfully' };
  }
}
