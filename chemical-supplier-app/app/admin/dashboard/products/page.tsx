"use client"

import { useState } from "react"
import { Plus, Search, Pencil, Trash2, ToggleLeft, ToggleRight, X, GripVertical } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { products as initialProducts, categories, type Product } from "@/lib/dummy-data"

export default function AdminProductsPage() {
  const [productList, setProductList] = useState<Product[]>(initialProducts)
  const [search, setSearch] = useState("")
  const [filterCategory, setFilterCategory] = useState<string>("all")
  const [editProduct, setEditProduct] = useState<Product | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null)

  const filtered = productList.filter((p) => {
    const matchesSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.casNumber?.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = filterCategory === "all" || p.category === filterCategory
    return matchesSearch && matchesCategory
  })

  function handleToggleActive(id: string) {
    setProductList((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isActive: !p.isActive } : p))
    )
  }

  function handleDelete(id: string) {
    setProductList((prev) => prev.filter((p) => p.id !== id))
    setDeleteTarget(null)
  }

  function handleSave(product: Product) {
    if (isCreating) {
      setProductList((prev) => [...prev, { ...product, id: String(Date.now()) }])
    } else {
      setProductList((prev) => prev.map((p) => (p.id === product.id ? product : p)))
    }
    setEditProduct(null)
    setIsCreating(false)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Products</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {productList.length} products ({productList.filter((p) => p.isActive).length} active)
          </p>
        </div>
        <Button
          onClick={() => {
            setIsCreating(true)
            setEditProduct({
              id: "",
              name: "",
              slug: "",
              casNumber: "",
              category: categories[0].name,
              description: "",
              hsnCode: "",
              isActive: true,
              sortOrder: productList.length + 1,
            })
          }}
        >
          <Plus className="size-4" />
          Add Product
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat.id} value={cat.name}>
                {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Product List */}
      <Card>
        <CardContent className="p-0">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <p className="text-lg font-medium text-foreground">No products found</p>
              <p className="mt-1 text-sm text-muted-foreground">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="divide-y">
              {filtered.map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <GripVertical className="mt-0.5 hidden size-4 shrink-0 cursor-grab text-muted-foreground/50 sm:block" />
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-medium text-foreground">{product.name}</p>
                        {!product.isActive && (
                          <Badge variant="outline" className="text-xs text-muted-foreground">
                            Inactive
                          </Badge>
                        )}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        <span>{product.category}</span>
                        {product.casNumber && <span>CAS: {product.casNumber}</span>}
                        {product.hsnCode && <span>HSN: {product.hsnCode}</span>}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => handleToggleActive(product.id)}
                      aria-label={product.isActive ? "Deactivate" : "Activate"}
                    >
                      {product.isActive ? (
                        <ToggleRight className="size-4 text-primary" />
                      ) : (
                        <ToggleLeft className="size-4 text-muted-foreground" />
                      )}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => {
                        setIsCreating(false)
                        setEditProduct(product)
                      }}
                      aria-label="Edit product"
                    >
                      <Pencil className="size-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => setDeleteTarget(product)}
                      aria-label="Delete product"
                    >
                      <Trash2 className="size-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Edit / Create Dialog */}
      <ProductFormDialog
        product={editProduct}
        isCreating={isCreating}
        onClose={() => {
          setEditProduct(null)
          setIsCreating(false)
        }}
        onSave={handleSave}
      />

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete Product</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete &quot;{deleteTarget?.name}&quot;? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={() => deleteTarget && handleDelete(deleteTarget.id)}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// ─── Product Form Dialog ─────────────────────────────────────────────────────

function ProductFormDialog({
  product,
  isCreating,
  onClose,
  onSave,
}: {
  product: Product | null
  isCreating: boolean
  onClose: () => void
  onSave: (product: Product) => void
}) {
  const [form, setForm] = useState<Product | null>(null)

  // Sync form state when product changes
  if (product && (!form || form.id !== product.id || (isCreating && form.name !== ""))) {
    // Only reset if product changed
  }

  function handleOpen() {
    if (product && !form) {
      setForm({ ...product })
    }
  }

  const isOpen = !!product
  const currentForm = form || product

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          setForm(null)
          onClose()
        } else {
          handleOpen()
        }
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{isCreating ? "Add New Product" : "Edit Product"}</DialogTitle>
          <DialogDescription>
            {isCreating ? "Fill in the details below to create a new product." : "Update the product details."}
          </DialogDescription>
        </DialogHeader>

        {currentForm && (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              const formData = new FormData(e.currentTarget)
              onSave({
                ...currentForm,
                name: formData.get("name") as string,
                slug: (formData.get("name") as string).toLowerCase().replace(/[^a-z0-9]+/g, "-"),
                casNumber: (formData.get("casNumber") as string) || null,
                category: formData.get("category") as string,
                description: (formData.get("description") as string) || null,
                hsnCode: (formData.get("hsnCode") as string) || null,
              })
              setForm(null)
            }}
            className="flex flex-col gap-4"
          >
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-foreground">
                Product Name <span className="text-destructive">*</span>
              </label>
              <Input name="name" defaultValue={currentForm.name} required />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-foreground">CAS Number</label>
                <Input name="casNumber" defaultValue={currentForm.casNumber || ""} placeholder="e.g. 67-64-1" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-foreground">HSN Code</label>
                <Input name="hsnCode" defaultValue={currentForm.hsnCode || ""} placeholder="e.g. 2914.11" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-foreground">Category</label>
              <select
                name="category"
                defaultValue={currentForm.category}
                className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-foreground">Description</label>
              <Textarea name="description" defaultValue={currentForm.description || ""} rows={3} />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => { setForm(null); onClose() }}>
                Cancel
              </Button>
              <Button type="submit">{isCreating ? "Create Product" : "Save Changes"}</Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
