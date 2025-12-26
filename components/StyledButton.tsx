// onPress={()=> {}}
// Button
// TouchableOpacity
// Pressable
import { COLORS } from "@/constants/ui";
import { Ionicons } from "@expo/vector-icons";
import {
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native";
import StyledText from "./StyledText";

type StyledButtonProps = TouchableOpacityProps & {
  label?: string;
  icon?: React.ComponentProps<typeof Ionicons>["name"];
  size?: "default" | "small" | "large";
  variant?: "primary" | "delete";
};

const StyledButton: React.FC<StyledButtonProps> = ({
  label,
  icon,
  size = "default",
  variant = "primary",
  disabled,
  ...props
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.base,
        // Sizes
        size === "small" && styles.small,
        // Variants
        variant === "delete" ? styles.delete : null,
        disabled ? styles.disabled : null,
      ]}
      {...props}
      disabled={disabled}
    >
      {label && <StyledText>{label}</StyledText>}
      {icon && (
        <Ionicons name={icon} size={14} color={COLORS.PRIMARY_TEXT}></Ionicons>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    backgroundColor: COLORS.PRIMARY_ACTIVE_BUTTOM,

    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 1,
  },
  disabled: {
    opacity: 0.5,
  },
  // Sizes
  small: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  // Colors
  delete: {
    backgroundColor: COLORS.PRIMARY_RED,
  },
});

export default StyledButton;
