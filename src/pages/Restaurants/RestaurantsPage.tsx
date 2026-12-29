import { useMemo, useState } from "react";
import { ImageOff, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseTabs from "@/Components/ui/CustomUi/ReuseTabs";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { Button } from "@/Components/ui/button";
import { Switch } from "@/Components/ui/switch";
import RecordFormModal from "@/Components/Dashboard/Content/RecordFormModal";
import MenuEditor from "@/Components/Dashboard/Restaurants/MenuEditor";
import {
  fromRestaurantValues,
  restaurantFields,
  toRestaurantValues,
  validateRestaurant,
} from "@/Components/Dashboard/Restaurants/restaurantFields";
import DetailField from "@/Components/Dashboard/Shared/DetailField";
import Notice from "@/Components/Dashboard/Shared/Notice";
import { newId } from "@/data/sampleStore";
import { restaurantStore } from "@/data/sample/stores";
import { contentStores } from "@/data/site/contentStores";
import { cn } from "@/lib/utils";
import { ContentValues, IRestaurant } from "@/types";
// import {
//   useGetRestaurantsQuery,
//   useCreateRestaurantMutation,
//   useUpdateRestaurantMutation,
//   useDeleteRestaurantMutation,
// } from "@/redux/features/restaurant/restaurantApi";
// import { recordFormData } from "@/utils/recordFormData";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

const TABS = [
  { label: "Restaurants", value: "restaurants" },
  { label: "Menus", value: "menus" },
];

const RestaurantsPage = () => {
  // TODO: wire to the restaurantApi hooks once the endpoints exist.
  // const { data, isFetching } = useGetRestaurantsQuery();
  // const [createRestaurant] = useCreateRestaurantMutation();
  // const [updateRestaurant] = useUpdateRestaurantMutation();
  // const [deleteRestaurant] = useDeleteRestaurantMutation();
  const restaurants = restaurantStore.useItems();
  const menuTabs = contentStores["menu-tabs"].useItems();
  const menuHeadings = contentStores["menu-headings"].useItems();
  const dishes = contentStores.menus.useItems();
  const [tab, setTab] = useState("restaurants");
  const [menuOf, setMenuOf] = useState("ashan");
  const [selected, setSelected] = useState<IRestaurant | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const notConnected = restaurants.filter((r) => r.isVisible && !r.openTableId).map((r) => r.name);
  const values = useMemo(() => (selected ? toRestaurantValues(selected) : undefined), [selected]);
  const menuOptions = [...restaurants.map((r) => ({ value: r._id, label: r.name })), { value: "shabbat", label: "Shabbat Experience" }];
  const menu = menuOptions.find((option) => option.value === menuOf) ?? menuOptions[0];

  const countDishes = (restaurantId: string) => {
    const tabIds = menuTabs.filter((item) => item.scope === restaurantId).map((item) => item._id);
    const headingIds = menuHeadings.filter((item) => tabIds.includes(item.scope)).map((item) => item._id);
    return dishes.filter((dish) => headingIds.includes(dish.scope)).length;
  };

  const openForm = (item: IRestaurant | null) => {
    setSelected(item);
    setIsFormOpen(true);
  };

  const handleSave = (next: ContentValues) => {
    // const body = await recordFormData(next);
    // const res = selected
    //   ? await tryCatchWrapper(updateRestaurant, { params: { id: selected._id }, body }, { toastLoadingMessage: "Saving..." })
    //   : await tryCatchWrapper(createRestaurant, { body }, { toastLoadingMessage: "Saving..." });
    // if (!res?.success) return;
    const changes = fromRestaurantValues(next);
    if (selected) restaurantStore.update(selected._id, changes);
    else restaurantStore.add({ _id: newId(), isVisible: false, ...changes });
    toast.success(selected ? `${changes.name} saved` : `${changes.name} added. Switch it on to show it.`);
    setIsFormOpen(false);
  };

  const handleVisible = (item: IRestaurant, isVisible: boolean) => {
    // const res = await tryCatchWrapper(updateRestaurant, { params: { id: item._id }, body: { isVisible } });
    // if (!res?.success) return;
    restaurantStore.update(item._id, { isVisible });
    toast.success(`${item.name} is ${isVisible ? "shown on" : "hidden from"} the website`);
  };

  const handleDelete = (item: IRestaurant) => {
    // const res = await tryCatchWrapper(deleteRestaurant, { params: { id: item._id } }, { toastLoadingMessage: "Deleting..." });
    // if (!res?.success) return;
    restaurantStore.remove(item._id);
    toast.success(`${item.name} deleted`);
    setIsDeleteOpen(false);
  };

  return (
    <PageWraper
      title="Dining & Menus"
      description="Restaurants of the year-round Casa Nizuc: bookings, hours and menus"
      actions={
        tab === "restaurants" && (
          <Button variant="secondary" onClick={() => openForm(null)}>
            <Plus /> Add restaurant
          </Button>
        )
      }
    >
      <div className="flex flex-wrap items-center gap-4">
        <ReuseTabs options={TABS} value={tab} onChange={setTab} className="border border-border bg-white" />
        {tab === "menus" && <ReuseFilterSelect options={menuOptions} value={menu.value} onChange={setMenuOf} triggerClassName="min-w-56" />}
      </div>

      {tab === "menus" && <MenuEditor key={menu.value} scope={menu.value} title={`${menu.label}: Menu`} />}

      {tab === "restaurants" && (
        <>
          {notConnected.length > 0 && (
            <Notice title={`${notConnected.length} restaurants are not connected to OpenTable`}>{notConnected.join(", ")}</Notice>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-5">
            {restaurants.map((r) => {
              const count = countDishes(r._id);
              return (
                <article key={r._id} className="flex flex-col overflow-hidden rounded-xl border border-border bg-white shadow-sm">
                  {r.photos[0] ? (
                    <img src={r.photos[0]} alt="" className={cn("h-40 w-full object-cover", !r.isVisible && "grayscale opacity-60")} />
                  ) : (
                    <span className="flex h-40 items-center justify-center bg-muted text-secondbase-color">
                      <ImageOff className="size-5" />
                    </span>
                  )}
                  <div className="flex flex-1 flex-col gap-4 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className="font-semibold text-base-color">{r.name}</h2>
                        <p className="text-sm text-secondbase-color">{r.kosherBadge}</p>
                      </div>
                      <label className="flex items-center gap-2 text-sm">
                        <Switch checked={r.isVisible} onCheckedChange={(v) => handleVisible(r, v)} aria-label={`Show ${r.name} on the website`} />
                        {r.isVisible ? "Shown" : "Hidden"}
                      </label>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <DetailField label="OpenTable ID" value={r.openTableId || "Not connected"} />
                      <DetailField label="Menu" value={count ? `${count} dishes` : "Not added"} />
                      <div className="col-span-full">
                        <DetailField
                          label={r.hoursDays ? `Hours, ${r.hoursDays}` : "Hours"}
                          value={r.meals.map((m) => (m.hours ? `${m.meal} ${m.hours}` : m.meal)).join(", ") || "Not confirmed"}
                        />
                      </div>
                    </div>

                    <div className="mt-auto flex flex-wrap gap-3">
                      <Button variant="outline" onClick={() => openForm(r)}>
                        <Pencil /> Edit
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setMenuOf(r._id);
                          setTab("menus");
                        }}
                      >
                        {count ? "Edit menu" : "Add menu"}
                      </Button>
                      <Button
                        variant="ghost"
                        className="text-destructive"
                        aria-label={`Delete ${r.name}`}
                        onClick={() => {
                          setSelected(r);
                          setIsDeleteOpen(true);
                        }}
                      >
                        <Trash2 />
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}

      <RecordFormModal
        open={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={selected ? `Edit ${selected.name}` : "Add restaurant"}
        fields={restaurantFields}
        values={values}
        validate={validateRestaurant}
        submitLabel={selected ? "Save changes" : "Add restaurant"}
        onSave={handleSave}
      />

      <ConfirmModal<IRestaurant>
        open={isDeleteOpen}
        onCancel={() => setIsDeleteOpen(false)}
        currentRecord={selected}
        onConfirm={handleDelete}
        title={`Delete ${selected?.name}?`}
        description="Its menu goes with it. To take it off the website for now, switch it off instead."
        confirmText="Delete restaurant"
      />
    </PageWraper>
  );
};

export default RestaurantsPage;
