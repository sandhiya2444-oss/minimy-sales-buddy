import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, ShoppingCart, Trash2 } from "lucide-react";
import { useSupabaseSalesData } from "@/hooks/useSupabaseSalesData";
import { useToast } from "@/hooks/use-toast";

const MENU_ITEMS = [
  // Milk Tea
  { name: "Milk Tea", price: 10, category: "Milk Tea" },
  { name: "Ginger Tea", price: 15, category: "Milk Tea" },
  { name: "Masala Tea", price: 15, category: "Milk Tea" },
  { name: "Cardamom Tea", price: 20, category: "Milk Tea" },
  { name: "Ginger Cardamom Tea", price: 20, category: "Milk Tea" },
  { name: "Kashmir Tea", price: 25, category: "Milk Tea" },
  { name: "Country Sugar", price: 5, category: "Milk Tea" },
  { name: "Parcel", price: 5, category: "Milk Tea" },
  
  // Milk
  { name: "Milk", price: 15, category: "Milk" },
  { name: "Almonds Milk", price: 20, category: "Milk" },
  { name: "Coffee", price: 20, category: "Milk" },
  { name: "Black Coffee", price: 15, category: "Milk" },
  { name: "Pepper Milk", price: 25, category: "Milk" },
  { name: "Horlicks", price: 20, category: "Milk" },
  { name: "Boost", price: 20, category: "Milk" },
  
  // Tea
  { name: "Black Tea", price: 15, category: "Tea" },
  { name: "Lemon Tea", price: 20, category: "Tea" },
  { name: "Green Tea", price: 15, category: "Tea" },
  { name: "Black Ginger Tea", price: 20, category: "Tea" },
  { name: "Ginger Lemon Tea", price: 20, category: "Tea" },
  { name: "Mint Tea", price: 15, category: "Tea" },
  { name: "Pepper Tea", price: 15, category: "Tea" },
  { name: "Kashmir Tea", price: 20, category: "Tea" },
  { name: "Cumin Tea", price: 15, category: "Tea" },
  { name: "Cumin Ginger Tea", price: 20, category: "Tea" },
  { name: "Pepper+Ginger Tea", price: 20, category: "Tea" },
  
  // Natural Flower Tea
  { name: "Jasmine Tea", price: 20, category: "Natural Flower Tea" },
  { name: "Hibiscus Tea", price: 20, category: "Natural Flower Tea" },
  { name: "Rose Tea", price: 20, category: "Natural Flower Tea" },
  { name: "Blue Tea", price: 20, category: "Natural Flower Tea" },
  { name: "Chamomile Tea", price: 20, category: "Natural Flower Tea" },
  { name: "Lavender Tea", price: 20, category: "Natural Flower Tea" },
  
  // Arabic Tea
  { name: "Arabic Tea", price: 20, category: "Arabic Tea" },
  { name: "Arabic Gawa", price: 30, category: "Arabic Tea" },
  { name: "Turkey Gawa", price: 30, category: "Arabic Tea" },
  
  // Snacks
  { name: "Samosa", price: 12, category: "Snacks" },
  { name: "Big Samosa", price: 15, category: "Snacks" },
  { name: "Veg Puff", price: 25, category: "Snacks" },
  { name: "Egg Puff", price: 28, category: "Snacks" },
  
  // Sandwich
  { name: "Vegetable", price: 0, category: "Sandwich" },
  { name: "Paneer", price: 0, category: "Sandwich" },
  { name: "Mushroom", price: 0, category: "Sandwich" },
  { name: "Cheese", price: 0, category: "Sandwich" },
  { name: "Cholate", price: 0, category: "Sandwich" },
  { name: "Jam", price: 0, category: "Sandwich" },
  
  // Mojitos
  { name: "Blue Curacao", price: 0, category: "Mojitos" },
  { name: "Blue Berry", price: 0, category: "Mojitos" },
  { name: "Rasaberry", price: 0, category: "Mojitos" },
  { name: "Strawberry", price: 0, category: "Mojitos" },
  { name: "Orange", price: 0, category: "Mojitos" },
  { name: "Lemon Mint", price: 0, category: "Mojitos" },
  { name: "Kala Katta", price: 0, category: "Mojitos" },
  { name: "Green Apple", price: 0, category: "Mojitos" },
  { name: "Bubble Gum", price: 0, category: "Mojitos" },
  { name: "Parcel", price: 0, category: "Mojitos" },
  
  // Milk Shake
  { name: "Rose Milk", price: 0, category: "Milk Shake" },
  { name: "Strawberry", price: 0, category: "Milk Shake" },
  { name: "Blue Berry", price: 0, category: "Milk Shake" },
  { name: "Orange", price: 0, category: "Milk Shake" },
  { name: "Mango", price: 0, category: "Milk Shake" },
  { name: "Kiwi", price: 0, category: "Milk Shake" },
  { name: "Pineapple", price: 0, category: "Milk Shake" },
  { name: "Chocolate", price: 0, category: "Milk Shake" },
  { name: "Sapja", price: 0, category: "Milk Shake" },
  { name: "Dates", price: 0, category: "Milk Shake" },
  { name: "Oreo", price: 0, category: "Milk Shake" },
  { name: "Badam", price: 0, category: "Milk Shake" },
  { name: "Pista", price: 0, category: "Milk Shake" },
  { name: "Banana", price: 0, category: "Milk Shake" },
  { name: "Parcel", price: 0, category: "Milk Shake" },
  
  // Fresh Juice
  { name: "Lemon Juice", price: 0, category: "Fresh Juice" },
  { name: "Lemon Soda", price: 0, category: "Fresh Juice" },
  { name: "Banana", price: 0, category: "Fresh Juice" },
  { name: "Apple", price: 0, category: "Fresh Juice" },
  { name: "Orange", price: 0, category: "Fresh Juice" },
  { name: "Mango", price: 0, category: "Fresh Juice" },
  { name: "Grapes", price: 0, category: "Fresh Juice" },
  { name: "Pomegranate", price: 0, category: "Fresh Juice" },
  { name: "Water Melon", price: 0, category: "Fresh Juice" },
  { name: "Musk Melon", price: 0, category: "Fresh Juice" },
  { name: "Pineapple", price: 0, category: "Fresh Juice" },
  { name: "Sweet Lime", price: 0, category: "Fresh Juice" },
  { name: "Papaya", price: 0, category: "Fresh Juice" },
  { name: "Fig Fresh Juice", price: 0, category: "Fresh Juice" },
  
  // Other Items
  { name: "Other", price: 0, category: "Other" },
];

export const AddSaleForm = () => {
  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [price, setPrice] = useState("");
  const [includeParcel, setIncludeParcel] = useState(false);
  const [parcelRate, setParcelRate] = useState("5");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredItems, setFilteredItems] = useState(MENU_ITEMS);
  const { addSale, sales, deleteSale, loading } = useSupabaseSalesData();
  const { toast } = useToast();

  // Show all sales, most recent first

  const handleDelete = async (id: string, itemName: string) => {
    try {
      await deleteSale(id);
      toast({
        title: "Sale Removed",
        description: `Removed ${itemName} from sales`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to remove sale. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handleMenuItemSelect = (value: string) => {
    const selectedItem = MENU_ITEMS.find(item => `${item.name} - ${item.category}` === value);
    if (selectedItem) {
      setItemName(selectedItem.name);
      setPrice(selectedItem.price.toString());
      setShowSuggestions(false);
    }
  };

  const handleItemNameChange = (value: string) => {
    setItemName(value);
    
    if (value.trim()) {
      const filtered = MENU_ITEMS.filter(item =>
        item.name.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredItems(filtered);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const selectSuggestion = (item: typeof MENU_ITEMS[0]) => {
    setItemName(item.name);
    setPrice(item.price.toString());
    setShowSuggestions(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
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
    const parcelRateNum = parseFloat(parcelRate);
    const finalPrice = includeParcel ? priceNum + parcelRateNum : priceNum;

    if (quantityNum <= 0 || priceNum <= 0) {
      toast({
        title: "Invalid Values",
        description: "Quantity and price must be greater than 0",
        variant: "destructive"
      });
      return;
    }

    const itemNameWithParcel = includeParcel ? `${itemName.trim()} + Parcel` : itemName.trim();

    try {
      await addSale({
        name: itemNameWithParcel,
        quantity: quantityNum,
        price: finalPrice
      });

      // Reset form
      setItemName("");
      setQuantity("1");
      setPrice("");
      setIncludeParcel(false);
      setShowSuggestions(false);

      toast({
        title: "Sale Added",
        description: `${quantityNum}x ${itemNameWithParcel} - ₹${(quantityNum * finalPrice).toFixed(2)}`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add sale. Please try again.",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="space-y-6">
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
              <Label htmlFor="menuSelect">Quick Select (Tea Traffic Menu)</Label>
              <Select onValueChange={handleMenuItemSelect}>
                <SelectTrigger className="text-base">
                  <SelectValue placeholder="Select from menu..." />
                </SelectTrigger>
                <SelectContent>
                  {MENU_ITEMS.map((item, index) => (
                    <SelectItem 
                      key={index} 
                      value={`${item.name} - ${item.category}`}
                    >
                      {item.name} - {item.category} {item.price > 0 && `(₹${item.price})`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2 relative">
              <Label htmlFor="itemName">Item Name</Label>
              <Input
                id="itemName"
                value={itemName}
                onChange={(e) => handleItemNameChange(e.target.value)}
                onFocus={() => {
                  if (itemName.trim()) {
                    setShowSuggestions(true);
                  }
                }}
                onBlur={() => {
                  // Delay hiding suggestions to allow clicking
                  setTimeout(() => setShowSuggestions(false), 150);
                }}
                placeholder="Type product name..."
                className="text-base"
                autoComplete="off"
              />
              
              {showSuggestions && filteredItems.length > 0 && (
                <div className="absolute z-10 w-full mt-1 bg-background border border-border rounded-md shadow-lg max-h-60 overflow-y-auto">
                  {filteredItems.slice(0, 8).map((item, index) => (
                    <div
                      key={index}
                      className="px-3 py-2 cursor-pointer hover:bg-accent hover:text-accent-foreground border-b border-border last:border-b-0"
                      onClick={() => selectSuggestion(item)}
                    >
                      <div className="font-medium">{item.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {item.category} {item.price > 0 && `• ₹${item.price}`}
                      </div>
                    </div>
                  ))}
                </div>
              )}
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

            <div className="space-y-3 p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="parcel" 
                  checked={includeParcel}
                  onCheckedChange={(checked) => setIncludeParcel(checked === true)}
                />
                <Label htmlFor="parcel" className="text-sm font-medium">
                  Add Parcel (+₹{parcelRate})
                </Label>
                {includeParcel && (
                  <span className="ml-auto text-sm text-primary font-medium">
                    +₹{parseFloat(parcelRate || "0").toFixed(2)}
                  </span>
                )}
              </div>
              
              {includeParcel && (
                <div className="flex items-center space-x-2">
                  <Label htmlFor="parcelRate" className="text-xs text-muted-foreground min-w-fit">
                    Parcel Rate:
                  </Label>
                  <Input
                    id="parcelRate"
                    type="number"
                    step="0.01"
                    min="0.01"
                    value={parcelRate}
                    onChange={(e) => setParcelRate(e.target.value)}
                    className="text-sm h-8"
                    placeholder="5.00"
                  />
                </div>
              )}
            </div>

            {price && (
              <div className="text-sm text-muted-foreground text-center">
                Total per item: ₹{includeParcel ? (parseFloat(price) + parseFloat(parcelRate || "0")).toFixed(2) : parseFloat(price || "0").toFixed(2)}
              </div>
            )}

            <Button type="submit" className="w-full" size="lg">
              <Plus className="h-4 w-4 mr-2" />
              Add Sale
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* All Sales with Delete Options */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            Manage Sales ({sales.length} total)
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-muted-foreground text-center py-4">
              Loading sales data...
            </p>
          ) : sales.length === 0 ? (
            <p className="text-muted-foreground text-center py-4">
              No sales added yet. Add your first sale above!
            </p>
          ) : (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {sales.map((sale) => (
                <div key={sale.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium">{sale.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {sale.quantity}x ₹{sale.price} = ₹{sale.total.toFixed(2)}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {sale.timestamp.toLocaleDateString()} at {sale.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(sale.id, sale.name)}
                    className="ml-2"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};