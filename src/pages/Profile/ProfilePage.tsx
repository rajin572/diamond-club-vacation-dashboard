import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import { FormInput, FormPassword } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Button } from "@/Components/ui/button";
import { FieldGroup } from "@/Components/ui/field";
import SectionCard from "@/Components/Dashboard/Shared/SectionCard";
import { adminStore } from "@/data/sample/stores";
// import { useGetProfileQuery, useUpdateProfileMutation } from "@/redux/features/profile/profileApi";
// import { useChangePasswordMutation } from "@/redux/features/auth/authApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

const profileSchema = z.object({
  fullName: z.string().trim().min(1, "Add your name"),
  email: z.email("Enter a valid email address"),
});

const passwordSchema = z
  .object({
    oldPassword: z.string().min(1, "Enter your current password"),
    newPassword: z.string().min(8, "Use at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((values) => values.newPassword === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "The passwords are not the same",
  });

const ProfilePage = () => {
  // TODO: wire to the profileApi hooks and useChangePasswordMutation once the endpoints exist.
  // const { data } = useGetProfileQuery();
  // const [updateProfile] = useUpdateProfileMutation();
  // const [changePassword] = useChangePasswordMutation();
  const me = adminStore.useItems()[0];
  const profile = useForm({ resolver: zodResolver(profileSchema), values: { fullName: me.fullName, email: me.email } });
  const password = useForm({
    resolver: zodResolver(passwordSchema),
    defaultValues: { oldPassword: "", newPassword: "", confirmPassword: "" },
  });

  const saveProfile = (values: z.infer<typeof profileSchema>) => {
    // const res = await tryCatchWrapper(updateProfile, { body: values }, { toastLoadingMessage: "Saving..." });
    // if (!res?.success) return;
    adminStore.update(me._id, values);
    toast.success("Profile saved");
  };

  const savePassword = () => {
    // const res = await tryCatchWrapper(changePassword, { body: password.getValues() }, { toastLoadingMessage: "Saving..." });
    // if (!res?.success) return;
    password.reset();
    toast.info("Preview only: the password was not changed");
  };

  return (
    <PageWraper title="My Profile" description="Your name, email and password">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-start">
        <SectionCard title="Profile">
          <form onSubmit={profile.handleSubmit(saveProfile)}>
            <FieldGroup>
              <FormInput control={profile.control} name="fullName" label="Full name" />
              <FormInput control={profile.control} name="email" label="Email" type="email" />
              <Button variant="secondary" type="submit" className="w-fit">
                Save profile
              </Button>
            </FieldGroup>
          </form>
        </SectionCard>

        <SectionCard title="Password">
          <form onSubmit={password.handleSubmit(savePassword)}>
            <FieldGroup>
              <FormPassword control={password.control} name="oldPassword" label="Current password" />
              <FormPassword control={password.control} name="newPassword" label="New password" />
              <FormPassword control={password.control} name="confirmPassword" label="New password again" />
              <Button variant="secondary" type="submit" className="w-fit">
                Change password
              </Button>
            </FieldGroup>
          </form>
        </SectionCard>
      </div>
    </PageWraper>
  );
};

export default ProfilePage;
