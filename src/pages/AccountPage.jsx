import { useEffect, useState } from "react";
import { LayerCard } from "@cloudflare/kumo";
import {
  UserCircle,
  EnvelopeSimple,
  LockKey,
  Eye,
  EyeSlash,
  PencilSimple,
  Check,
  X,
  ShieldCheck,
  Key,
} from "@phosphor-icons/react";
import { useAuth } from "../context/AuthContext.jsx";
import { changePassword } from "../api/auth.js";
import { updateProfile } from "../api/auth.js";

function FieldRow({
  field,
  label,
  icon: Icon,
  placeholder,
  value,
  isEditing,
  editValue,
  onEditValueChange,
  onStart,
  onSave,
  onCancel,
}) {
  return (
    <div className="group flex flex-col gap-3 border-b border-kumo-line py-5 last:border-b-0 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-kumo-fill text-kumo-default">
          <Icon size={20} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-wider text-kumo-subtle">
            {label}
          </p>

          {isEditing ? (
            <input
              autoFocus
              type={field === "email" ? "email" : "text"}
              value={editValue}
              onChange={(e) => onEditValueChange(e.target.value)}
              placeholder={placeholder}
              className="mt-1 w-full max-w-md rounded-lg border border-kumo-line bg-kumo-base px-3 py-2 text-sm text-kumo-default outline-none focus:border-kumo-strong"
            />
          ) : (
            <p className="mt-1 truncate text-sm font-semibold text-kumo-strong">
              {value || "Not provided"}
            </p>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:justify-end">
        {isEditing ? (
          <>
            <button
              type="button"
              onClick={() => onSave(field)}
              className="flex items-center gap-1.5 rounded-lg bg-kumo-strong px-3 py-2 border hover:rounded-none text-xs font-medium text-black transition hover:opacity-90"
            >
              <Check size={15} />
              Save
            </button>

            <button
              type="button"
              onClick={onCancel}
              className="flex items-center gap-1.5 rounded-lg border hover:rounded-none border-kumo-line px-3 py-2 text-xs font-medium text-kumo-default transition hover:bg-kumo-fill"
            >
              <X size={15} />
              Cancel
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => onStart(field)}
            className="flex items-center gap-2 rounded-lg border hover:rounded-none border-kumo-line px-3 py-2 text-xs font-medium text-kumo-default transition hover:border-kumo-strong hover:bg-kumo-fill"
          >
            <PencilSimple size={15} />
            Edit
          </button>
        )}
      </div>
    </div>
  );
}

function PasswordField({
  label,
  name,
  value,
  onChange,
  visible,
  toggleVisibility,
  placeholder,
  autoComplete,
  autoFocus = false,
}) {
  return (
    <div>
      <label
        htmlFor={`pw-${name}`}
        className="mb-2 block text-sm font-medium text-kumo-default"
      >
        {label}
      </label>

      <div className="relative">
        <input
          id={`pw-${name}`}
          type={visible ? "text" : "password"}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          autoFocus={autoFocus}
          required
          maxLength={72}
          className="w-full rounded-xl border border-kumo-line bg-kumo-base px-4 py-3 pr-12 text-sm text-kumo-default outline-none transition focus:border-kumo-strong"
        />

        <button
          type="button"
          onClick={toggleVisibility}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-kumo-subtle transition hover:text-kumo-default"
        >
          {visible ? <EyeSlash size={19} /> : <Eye size={19} />}
        </button>
      </div>
    </div>
  );
}

const emptyPassword = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

export default function AccountPage() {
  const { user } = useAuth();

  const [profile, setProfile] = useState({ name: "", email: "" });

  const [editing, setEditing] = useState("");
  const [editValue, setEditValue] = useState("");
  const [passwordOpen, setPasswordOpen] = useState(false);

  const [password, setPassword] = useState(emptyPassword);
  const [updatingPassword, setUpdatingPassword] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (user) {
      setProfile({
        name: user.name || "",
        email: user.email || "",
      });
    }
  }, [user]);

  const startEditing = (field) => {
    setEditing(field);
    setEditValue(profile[field]);
    setError("");
    setSuccess("");
  };

  const cancelEditing = () => {
    setEditing("");
    setEditValue("");
  };

  const saveField = async (field) => {
  const value = editValue.trim();

  setError("");
  setSuccess("");

  if (!value) {
    setError(`${field === "name" ? "Name" : "Email"} cannot be empty.`);
    return;
  }

  if (field === "name" && value.length < 2) {
    setError("Name must contain at least 2 characters.");
    return;
  }

  if (
    field === "email" &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  ) {
    setError("Please enter a valid email address.");
    return;
  }

  try {
    const response = await updateProfile({
      [field]: value,
    });

    const updatedUser = response.data;

    setProfile({
      name: updatedUser.name,
      email: updatedUser.email,
    });

    setEditing("");
    setEditValue("");

    setSuccess(response.message || "Profile updated successfully.");
  } catch (err) {
    setError(
      err.response?.data?.message ||
        "Unable to update profile. Please try again."
    );
  }
};

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPassword((prev) => ({ ...prev, [name]: value }));
  };

  const closePasswordForm = () => {
    setPasswordOpen(false);
    setPassword(emptyPassword);
    setShowCurrentPassword(false);
    setShowNewPassword(false);
    setShowConfirmPassword(false);
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!password.currentPassword) {
      setError("Please enter your current password.");
      return;
    }

    if (password.newPassword.length < 8) {
      setError("New password must contain at least 8 characters.");
      return;
    }

    if (password.newPassword.length > 72) {
      setError("New password cannot exceed 72 characters.");
      return;
    }

    if (password.newPassword !== password.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.currentPassword === password.newPassword) {
      setError("Your new password must be different from your current password.");
      return;
    }

    try {
      setUpdatingPassword(true);

      const response = await changePassword({
        currentPassword: password.currentPassword,
        newPassword: password.newPassword,
      });

      closePasswordForm();
      setSuccess(response?.message || "Password updated successfully.");
    } catch (err) {
      setError(
        err.userMessage ||
          err.response?.data?.message ||
          err.message ||
          "Unable to update password. Please try again."
      );
    } finally {
      setUpdatingPassword(false);
    }
  };

  const passwordsMatch = password.newPassword === password.confirmPassword;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Page heading */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <UserCircle size={25} className="text-kumo-strong" />
            <h1 className="text-2xl font-bold tracking-tight text-kumo-strong">
              My Account
            </h1>
          </div>
          <p className="mt-1 text-sm text-kumo-subtle">
            Manage your personal information and account security.
          </p>
        </div>

        <div className="flex w-fit items-center gap-2 rounded-full border border-kumo-line bg-kumo-fill px-3 py-1.5">
          <ShieldCheck size={16} className="text-green-600" />
          <span className="text-xs font-medium text-kumo-default">
            Personal account
          </span>
        </div>
      </div>

      {/* Feedback */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <X size={18} className="mt-0.5 shrink-0" />
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
        >
          <Check size={18} className="mt-0.5 shrink-0" />
          {success}
        </div>
      )}

      {/* Profile card */}
      <LayerCard className="overflow-hidden">
        <div className="border-b border-kumo-line bg-kumo-fill/50 p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-kumo-base text-kumo-strong shadow-sm">
              <UserCircle size={25} />
            </div>
            <div>
              <h2 className="font-semibold text-kumo-strong">
                Personal information
              </h2>
              <p className="text-xs text-kumo-subtle">Your account details</p>
            </div>
          </div>
        </div>

        <div className="px-5 sm:px-6">
          <FieldRow
            field="name"
            label="Full name"
            icon={UserCircle}
            placeholder="Enter your name"
            value={profile.name}
            isEditing={editing === "name"}
            editValue={editValue}
            onEditValueChange={setEditValue}
            onStart={startEditing}
            onSave={saveField}
            onCancel={cancelEditing}
          />

          <FieldRow
            field="email"
            label="Email address"
            icon={EnvelopeSimple}
            placeholder="Enter your email"
            value={profile.email}
            isEditing={editing === "email"}
            editValue={editValue}
            onEditValueChange={setEditValue}
            onStart={startEditing}
            onSave={saveField}
            onCancel={cancelEditing}
          />
        </div>
      </LayerCard>

      {/* Security card */}
      <LayerCard className="overflow-hidden">
        <div className="border-b border-kumo-line bg-kumo-fill/50 p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-kumo-base text-kumo-strong shadow-sm">
              <LockKey size={24} />
            </div>
            <div>
              <h2 className="font-semibold text-kumo-strong">
                Password & security
              </h2>
              <p className="text-xs text-kumo-subtle">
                Keep your account secure with a strong password.
              </p>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          {!passwordOpen ? (
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-kumo-fill text-kumo-subtle">
                  <Key size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-kumo-strong">
                    Password
                  </p>
                  <p className="text-xs text-kumo-subtle">••••••••••••</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setPasswordOpen(true);
                  setError("");
                  setSuccess("");
                }}
                className="flex items-center justify-center gap-2 border hover:rounded-none rounded-lg bg-kumo-strong px-4 py-2.5 text-sm font-medium text-black transition hover:opacity-90"
              >
                <LockKey size={17} />
                Update Password
              </button>
            </div>
          ) : (
            <form onSubmit={handlePasswordSubmit} className="space-y-5">
              <div>
                <h3 className="font-semibold text-kumo-strong">
                  Change your password
                </h3>
                <p className="mt-1 text-xs text-kumo-subtle">
                  Enter your current password, then choose a new one with at
                  least 8 characters.
                </p>
              </div>

              <PasswordField
                label="Current password"
                name="currentPassword"
                value={password.currentPassword}
                onChange={handlePasswordChange}
                visible={showCurrentPassword}
                toggleVisibility={() => setShowCurrentPassword((prev) => !prev)}
                placeholder="Enter your current password"
                autoComplete="current-password"
                autoFocus
              />

              <PasswordField
                label="New password"
                name="newPassword"
                value={password.newPassword}
                onChange={handlePasswordChange}
                visible={showNewPassword}
                toggleVisibility={() => setShowNewPassword((prev) => !prev)}
                placeholder="Enter your new password"
                autoComplete="new-password"
              />

              <PasswordField
                label="Confirm new password"
                name="confirmPassword"
                value={password.confirmPassword}
                onChange={handlePasswordChange}
                visible={showConfirmPassword}
                toggleVisibility={() => setShowConfirmPassword((prev) => !prev)}
                placeholder="Confirm your new password"
                autoComplete="new-password"
              />

              {password.confirmPassword && (
                <p
                  className={`flex items-center gap-1.5 text-xs ${
                    passwordsMatch ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {passwordsMatch ? <Check size={15} /> : <X size={15} />}
                  {passwordsMatch ? "Passwords match" : "Passwords do not match"}
                </p>
              )}

              <div className="flex flex-col-reverse gap-2 border-t border-kumo-line pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closePasswordForm}
                  disabled={updatingPassword}
                  className="rounded-lg border border-kumo-line px-4 py-2.5 hover:rounded-none text-sm font-medium text-kumo-default transition hover:bg-kumo-fill disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={updatingPassword}
                  className="flex items-center justify-center gap-2 rounded-lg border bg-kumo-strong px-4 py-2.5 text-sm font-medium text-black transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Check size={17} />
                  {updatingPassword ? "Updating..." : "Save new password"}
                </button>
              </div>
            </form>
          )}
        </div>
      </LayerCard>
    </div>
  );
}