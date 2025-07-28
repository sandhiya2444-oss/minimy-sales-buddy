import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, ShoppingCart } from "lucide-react";
import { useSalesData } from "@/hooks/useSalesData";
import { useToast } from "@/hooks/use-toast";

export const AddSaleForm = () => {
  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const { addSale } = useSalesData();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!itemName.trim() || !quantity || !price) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields",
        variant: "destructive"
      });
      return;
    }

    const quantityNum = parseInt(quantity);
    const priceNum = parseFloat(price);

    if (quantityNum <= 0 || priceNum <= 0) {
      toast({
        title: "Invalid Values",
        description: "Quantity and price must be greater than 0",
        variant: "destructive"
      });
      return;
    }

    addSale({
      name: itemName.trim(),
      quantity: quantityNum,
      price: priceNum
    });

    // Reset form
    setItemName("");
    setQuantity("");
    setPrice("");

    toast({
      title: "Sale Added",
      description: `${quantityNum}x ${itemName} - ₹${(quantityNum * priceNum).toFixed(2)}`,
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShoppingCart className="h-5 w-5 text-primary" />
          Add New Sale
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="itemName">Item Name</Label>
            <Input
              id="itemName"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              placeholder="e.g., Notebook, Pen, etc."
              className="text-base"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="1"
                className="text-base"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="price">Price (₹)</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0.00"
                className="text-base"
              />
            </div>
          </div>

          <Button type="submit" className="w-full" size="lg">
            <Plus className="h-4 w-4 mr-2" />
            Add Sale
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};