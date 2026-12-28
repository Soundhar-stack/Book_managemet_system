import { IsInt, IsNotEmpty, IsString, IsNumber, Min, IsOptional } from "class-validator";

export class BookDto {
    @IsNotEmpty({ message: "Title is required" })
    @IsString()
    title!: string;

    @IsNotEmpty({ message: "ISBN is required" })
    @IsString()
    isbn!: string;

    @IsNotEmpty({ message: "Author ID is required" })
    @IsInt()
    @Min(1, { message: "Author ID must be a positive integer" })
    authorId!: number;

    @IsNotEmpty({ message: "Category ID is required" })
    @IsInt()
    @Min(1, { message: "Category ID must be a positive integer" })
    categoryId!: number;

    @IsNotEmpty({ message: "Price is required" })
    @IsNumber()
    @Min(0, { message: "Price must be a positive number" })
    price!: number;

    @IsNotEmpty({ message: "Stock is required" })
    @IsNumber()
    @Min(0, { message: "Stock must be a positive number" })
    stock!: number;

    @IsOptional()
    @IsString()
    imageUrl?: string;
}