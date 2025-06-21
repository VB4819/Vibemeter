import { Mail, Phone, Calendar, BadgeInfo } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

// TypeScript interface for user data (matching profile-card structure)
interface UserData {
  employee_id: string;
  employee_name: string;
  email: string;
  phone?: string;
  hire_date?: string;
  created_at: string;
}

// TypeScript interface for component props
interface ContactCardProps {
  userData?: UserData;
  className?: string;
}

const ContactCard = ({ userData, className }: ContactCardProps) => {
  if (!userData) {
    return (
      <div className={`mx-auto w-full ${className}`}>
        <Card className="rounded-2xl shadow-md py-4">
          <CardContent className="px-4 pb-2 space-y-2">
            <h2 className="text-md font-semibold">Contact Information</h2>
            <div className="space-y-2">
              <div className="h-4 w-full rounded bg-gray-300 animate-pulse"></div>
              <div className="h-4 w-3/4 rounded bg-gray-300 animate-pulse"></div>
              <div className="h-4 w-5/6 rounded bg-gray-300 animate-pulse"></div>
              <div className="h-4 w-1/2 rounded bg-gray-300 animate-pulse"></div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  return (
    <div className={`mx-auto w-full ${className}`}>
      <Card className="rounded-2xl shadow-md py-4">
        <CardContent className="px-4 pb-2 space-y-2">
          <h2 className="text-md font-semibold">Contact Information</h2>
          <div className="flex items-center space-x-2">
            <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
            <span className="text-sm truncate">{userData.email}</span>
          </div>
          {userData.phone && (
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
              <span className="text-sm">{userData.phone}</span>
            </div>
          )}
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
            <span className="text-sm">
              Joined {formatDate(userData.hire_date || userData.created_at)}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <BadgeInfo className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
            <span className="text-sm">ID: {userData.employee_id}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ContactCard;
